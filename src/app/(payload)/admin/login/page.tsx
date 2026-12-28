import type { Metadata } from "next";
import { ShadeAdminLogo } from "@/components/admin/brand";

export const metadata: Metadata = {
  title: "Admin Access — Shade Studios",
  robots: { index: false, follow: false, noarchive: true },
};

type LoginPageProps = {
  searchParams: Promise<{ error?: string | string[] }>;
};

const errorMessages: Record<string, string> = {
  google_not_configured: "Google sign-in is not configured yet.",
  google_cancelled: "Google sign-in was cancelled.",
  google_failed: "Google sign-in could not be completed. Please try again.",
  google_unavailable: "Google sign-in is temporarily unavailable.",
  unauthorized: "This Google account is not authorized.",
  owner_conflict: "The owner account needs administrator attention.",
};

export default async function AdminLoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;
  const errorCode = Array.isArray(params.error) ? params.error[0] : params.error;
  const errorMessage = errorCode ? errorMessages[errorCode] : undefined;

  return (
    <main className="shade-google-login">
      <section className="shade-google-login__panel" aria-labelledby="shade-login-title">
        <div className="shade-google-login__brand">
          <ShadeAdminLogo />
        </div>
        <p className="shade-google-login__eyebrow">ADMIN ACCESS</p>
        <h1 id="shade-login-title">Welcome back.</h1>
        <p className="shade-google-login__copy">Sign in with your Google account to continue.</p>
        {errorMessage ? (
          <p className="shade-google-login__error" role="alert">{errorMessage}</p>
        ) : null}
        <form action="/api/auth/google/start" method="get">
          <button className="shade-google-login__button" type="submit">
            <span className="shade-google-login__google" aria-hidden="true">G</span>
            <span>Continue with Google</span>
          </button>
        </form>
      </section>
    </main>
  );
}
