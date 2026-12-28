import { randomBytes, createHash } from "node:crypto";
import { NextResponse, type NextRequest } from "next/server";
import {
  getGoogleOAuthConfig,
  getSiteOrigin,
  GOOGLE_NONCE_COOKIE,
  GOOGLE_OAUTH_TTL_SECONDS,
  GOOGLE_STATE_COOKIE,
  GOOGLE_VERIFIER_COOKIE,
} from "@/auth/google";

const COOKIE_PATH = "/api/auth/google";

function setOAuthCookie(
  response: NextResponse,
  name: string,
  value: string,
): void {
  response.cookies.set(name, value, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: COOKIE_PATH,
    maxAge: GOOGLE_OAUTH_TTL_SECONDS,
  });
}

export function GET(request: NextRequest) {
  const config = getGoogleOAuthConfig();
  const siteOrigin = getSiteOrigin();

  if (!config || !siteOrigin) {
    return NextResponse.redirect(new URL("/admin/login?error=google_not_configured", request.url));
  }

  const state = randomBytes(32).toString("base64url");
  const nonce = randomBytes(32).toString("base64url");
  const verifier = randomBytes(32).toString("base64url");
  const challenge = createHash("sha256").update(verifier).digest("base64url");
  const authorizationUrl = new URL("https://accounts.google.com/o/oauth2/v2/auth");
  authorizationUrl.search = new URLSearchParams({
    client_id: config.clientId,
    redirect_uri: config.redirectUri,
    response_type: "code",
    scope: "openid email profile",
    state,
    nonce,
    code_challenge: challenge,
    code_challenge_method: "S256",
    prompt: "select_account",
  }).toString();

  const response = NextResponse.redirect(authorizationUrl);
  setOAuthCookie(response, GOOGLE_STATE_COOKIE, state);
  setOAuthCookie(response, GOOGLE_NONCE_COOKIE, nonce);
  setOAuthCookie(response, GOOGLE_VERIFIER_COOKIE, verifier);
  return response;
}
