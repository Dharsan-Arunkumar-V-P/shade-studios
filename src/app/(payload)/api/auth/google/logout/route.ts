import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";
import { getPayload } from "payload";
import config from "@payload-config";
import {
  ADMIN_SESSION_COOKIE,
  hashAdminSession,
  isTrustedOrigin,
} from "@/auth/google";

export async function POST(request: NextRequest) {
  if (!isTrustedOrigin(request.headers.get("origin"))) {
    return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  }

  const sessionToken = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  const response = new NextResponse(null, { status: 204 });
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 0,
  });

  if (!sessionToken || !/^[A-Za-z0-9_-]{43}$/.test(sessionToken)) return response;

  let payload;
  try {
    payload = await getPayload({ config });
    await payload.delete({
      collection: "admin-sessions",
      where: { tokenHash: { equals: hashAdminSession(sessionToken) } },
      overrideAccess: true,
    });
    return response;
  } catch (error) {
    payload?.logger.error({ err: error, msg: "Could not revoke the Google admin session during logout." });
    return NextResponse.json({ error: "The session could not be revoked. Please retry." }, { status: 500 });
  }
}
