import { randomBytes, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  ADMIN_SESSION_COOKIE,
  ADMIN_SESSION_TTL_SECONDS,
  AUTHORIZED_GOOGLE_EMAIL,
  getGoogleOAuthConfig,
  getSiteOrigin,
  GOOGLE_NONCE_COOKIE,
  GOOGLE_STATE_COOKIE,
  GOOGLE_VERIFIER_COOKIE,
  hashAdminSession,
  verifyGoogleIdentity,
} from "@/auth/google";

function cookiesCleared(response: NextResponse): NextResponse {
  response.cookies.set(GOOGLE_STATE_COOKIE, "", { path: "/api/auth/google", maxAge: 0 });
  response.cookies.set(GOOGLE_NONCE_COOKIE, "", { path: "/api/auth/google", maxAge: 0 });
  response.cookies.set(GOOGLE_VERIFIER_COOKIE, "", { path: "/api/auth/google", maxAge: 0 });
  return response;
}

function loginRedirect(request: NextRequest, error: string): NextResponse {
  const siteOrigin = getSiteOrigin();
  const redirect = new URL("/admin/login", siteOrigin ?? request.url);
  redirect.searchParams.set("error", error);
  return cookiesCleared(NextResponse.redirect(redirect));
}

function matchesState(expected: string | undefined, actual: string | null): boolean {
  if (!expected || !actual) return false;
  const expectedBytes = Buffer.from(expected);
  const actualBytes = Buffer.from(actual);
  return expectedBytes.length === actualBytes.length && timingSafeEqual(expectedBytes, actualBytes);
}

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams;
  if (query.has("error")) {
    return loginRedirect(request, "google_cancelled");
  }

  const code = query.get("code");
  const state = query.get("state");
  const cookieStore = await cookies();
  const savedState = cookieStore.get(GOOGLE_STATE_COOKIE)?.value;
  const nonce = cookieStore.get(GOOGLE_NONCE_COOKIE)?.value;
  const verifier = cookieStore.get(GOOGLE_VERIFIER_COOKIE)?.value;
  const oauth = getGoogleOAuthConfig();

  if (!oauth || !matchesState(savedState, state) || !nonce || !verifier || !code) {
    return loginRedirect(request, oauth ? "google_failed" : "google_not_configured");
  }

  let idToken: string;
  try {
    const tokenResponse = await fetch("https://oauth2.googleapis.com/token", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        code,
        client_id: oauth.clientId,
        client_secret: oauth.clientSecret,
        redirect_uri: oauth.redirectUri,
        grant_type: "authorization_code",
        code_verifier: verifier,
      }),
      cache: "no-store",
      signal: AbortSignal.timeout(10_000),
    });

    if (!tokenResponse.ok) {
      console.error(`Google OAuth code exchange failed with status ${tokenResponse.status}.`);
      return loginRedirect(request, "google_failed");
    }

    const tokenData: unknown = await tokenResponse.json();
    if (
      !tokenData
      || typeof tokenData !== "object"
      || !("id_token" in tokenData)
      || typeof tokenData.id_token !== "string"
    ) {
      console.error("Google OAuth code exchange response did not contain an ID token.");
      return loginRedirect(request, "google_failed");
    }
    idToken = tokenData.id_token;
  } catch (error) {
    console.error("Google OAuth code exchange could not be completed.", error);
    return loginRedirect(request, "google_unavailable");
  }

  let identity: Awaited<ReturnType<typeof verifyGoogleIdentity>>;
  try {
    identity = await verifyGoogleIdentity(idToken, oauth.clientId, nonce);
  } catch (error) {
    console.error("Google ID token verification failed.", error);
    return loginRedirect(request, "google_failed");
  }

  if (!identity || identity.email !== AUTHORIZED_GOOGLE_EMAIL) {
    return loginRedirect(request, "unauthorized");
  }

  let payload: Awaited<ReturnType<typeof getPayload>> | undefined;
  try {
    payload = await getPayload({ config });
    const existingUsers = await payload.find({
      collection: "users",
      where: { email: { equals: AUTHORIZED_GOOGLE_EMAIL } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    });
    let owner = existingUsers.docs[0];

    if (owner?.googleSubject && owner.googleSubject !== identity.subject) {
      return loginRedirect(request, "owner_conflict");
    }

    if (owner && !owner.googleSubject) {
      owner = await payload.update({
        collection: "users",
        id: owner.id,
        data: { googleSubject: identity.subject },
        overrideAccess: true,
      });
    } else if (!owner) {
      const { totalDocs } = await payload.count({ collection: "users", overrideAccess: true });
      if (totalDocs > 0) {
        return loginRedirect(request, "owner_conflict");
      }

      owner = await payload.create({
        collection: "users",
        data: {
          email: AUTHORIZED_GOOGLE_EMAIL,
          googleSubject: identity.subject,
          role: "owner",
        },
        overrideAccess: true,
      });
    }

    const now = new Date();
    const expiresAt = new Date(now.getTime() + ADMIN_SESSION_TTL_SECONDS * 1000).toISOString();
    await payload.delete({
      collection: "admin-sessions",
      where: { expiresAt: { less_than: now.toISOString() } },
      overrideAccess: true,
    });

    const sessionToken = randomBytes(32).toString("base64url");
    await payload.create({
      collection: "admin-sessions",
      data: {
        tokenHash: hashAdminSession(sessionToken),
        user: owner.id,
        expiresAt,
      },
      overrideAccess: true,
    });

    const response = NextResponse.redirect(new URL("/admin", getSiteOrigin() ?? request.url));
    response.cookies.set(ADMIN_SESSION_COOKIE, sessionToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: ADMIN_SESSION_TTL_SECONDS,
    });
    response.cookies.set(GOOGLE_STATE_COOKIE, "", { path: "/api/auth/google", maxAge: 0 });
    response.cookies.set(GOOGLE_NONCE_COOKIE, "", { path: "/api/auth/google", maxAge: 0 });
    response.cookies.set(GOOGLE_VERIFIER_COOKIE, "", { path: "/api/auth/google", maxAge: 0 });
    return response;
  } catch (error) {
    payload?.logger.error({ err: error, msg: "Could not create the authorized Google admin session." });
    return loginRedirect(request, "google_unavailable");
  }
}
