import { createHash } from "node:crypto";
import { createRemoteJWKSet, jwtVerify } from "jose";
import type { AuthStrategyFunction } from "payload";

export const AUTHORIZED_GOOGLE_EMAIL = "shadeddak69@gmail.com";
export const ADMIN_SESSION_COOKIE = "shade-admin-session";
export const ADMIN_SESSION_TTL_SECONDS = 60 * 60 * 8;
export const GOOGLE_STATE_COOKIE = "shade-google-state";
export const GOOGLE_VERIFIER_COOKIE = "shade-google-verifier";
export const GOOGLE_NONCE_COOKIE = "shade-google-nonce";
export const GOOGLE_OAUTH_TTL_SECONDS = 60 * 10;

const GOOGLE_JWKS = createRemoteJWKSet(new URL("https://www.googleapis.com/oauth2/v3/certs"));
const SAFE_METHODS = new Set(["GET", "HEAD", "OPTIONS"]);

export function getSiteOrigin(): string | null {
  const configuredOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configuredOrigin) return null;

  try {
    const url = new URL(configuredOrigin);
    if (
      !["http:", "https:"].includes(url.protocol)
      || url.username
      || url.password
      || (process.env.NODE_ENV === "production" && url.protocol !== "https:")
    ) {
      return null;
    }

    return url.origin;
  } catch {
    return null;
  }
}

export function isTrustedOrigin(origin: string | null): boolean {
  if (!origin) return false;

  const siteOrigin = getSiteOrigin();
  return origin === siteOrigin
    || (process.env.NODE_ENV !== "production" && origin === "http://localhost:3000");
}

export function getGoogleOAuthConfig(): { clientId: string; clientSecret: string; redirectUri: string } | null {
  const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET?.trim();
  const siteOrigin = getSiteOrigin();

  if (!clientId || !clientSecret || !siteOrigin) return null;

  return {
    clientId,
    clientSecret,
    redirectUri: new URL("/api/auth/google/callback", siteOrigin).toString(),
  };
}

export function hashAdminSession(token: string): string {
  return createHash("sha256").update(token).digest("hex");
}

export function readCookie(headers: Headers, name: string): string | null {
  const cookieHeader = headers.get("cookie");
  if (!cookieHeader) return null;

  const prefix = `${name}=`;
  const cookie = cookieHeader.split(";").map((part) => part.trim()).find((part) => part.startsWith(prefix));
  return cookie ? cookie.slice(prefix.length) : null;
}

export async function verifyGoogleIdentity(
  idToken: string,
  clientId: string,
  expectedNonce: string,
): Promise<{ email: string; subject: string } | null> {
  const { payload } = await jwtVerify(idToken, GOOGLE_JWKS, {
    issuer: ["https://accounts.google.com", "accounts.google.com"],
    audience: clientId,
  });
  const email = payload.email;
  const subject = payload.sub;

  if (
    typeof email !== "string"
    || email.trim().toLowerCase() !== AUTHORIZED_GOOGLE_EMAIL
    || payload.email_verified !== true
    || payload.nonce !== expectedNonce
    || typeof subject !== "string"
    || !subject
  ) {
    return null;
  }

  return { email: AUTHORIZED_GOOGLE_EMAIL, subject };
}

export const googleSessionStrategy: AuthStrategyFunction = async ({ headers, payload, req }) => {
  if (req?.method && !SAFE_METHODS.has(req.method.toUpperCase()) && !isTrustedOrigin(headers.get("origin"))) {
    return { user: null };
  }

  const token = readCookie(headers, ADMIN_SESSION_COOKIE);
  if (!token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return { user: null };

  const now = new Date().toISOString();
  const sessions = await payload.find({
    collection: "admin-sessions",
    where: {
      and: [
        { tokenHash: { equals: hashAdminSession(token) } },
        { expiresAt: { greater_than: now } },
      ],
    },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  const session = sessions.docs[0];
  if (!session) return { user: null };

  const userId = typeof session.user === "object" ? session.user.id : session.user;
  const user = await payload.findByID({
    collection: "users",
    id: userId,
    depth: 0,
    overrideAccess: true,
  });

  if (
    user.email.trim().toLowerCase() !== AUTHORIZED_GOOGLE_EMAIL
    || !user.googleSubject
  ) {
    return { user: null };
  }

  return {
    user: {
      ...user,
      _strategy: "google-session",
      collection: "users",
    },
  };
};
