import Link from "next/link";

type AdminSetupRequiredProps = { ownerAccountMissing?: boolean };

export function AdminSetupRequired({ ownerAccountMissing = false }: AdminSetupRequiredProps) {
  return (
    <main className="admin-setup">
      <div className="admin-setup__card">
        <svg className="admin-setup__moon" viewBox="0 0 32 32" aria-hidden="true">
          <path d="M22.1 4.1a12.7 12.7 0 1 0 5.8 17.4A11.2 11.2 0 0 1 22.1 4.1Z" fill="currentColor" />
        </svg>
        <p className="admin-setup__eyebrow">SHADE STUDIOS / ADMIN ACCESS</p>
        {ownerAccountMissing ? (
          <>
            <h1>Google sign-in<br /><em>required.</em></h1>
            <p className="admin-setup__body">The owner account is provisioned only after Google verifies the authorized account. No public registration or password login is available.</p>
            <Link href="/admin/login">Continue to admin access</Link>
          </>
        ) : (
          <>
            <h1>Admin setup<br /><em>required.</em></h1>
            <p className="admin-setup__body">The CMS needs its database, Payload secret and Google OAuth credentials before sign-in can start. No registration or password login is enabled.</p>
            <ol>
              <li>Copy <code>.env.example</code> to <code>.env</code> in the project root.</li>
              <li>Configure <code>DATABASE_URL</code>, <code>PAYLOAD_SECRET</code>, <code>NEXT_PUBLIC_SITE_URL</code>, <code>GOOGLE_CLIENT_ID</code> and <code>GOOGLE_CLIENT_SECRET</code>.</li>
              <li>Register <code>/api/auth/google/callback</code> as an authorized Google OAuth redirect URI.</li>
            </ol>
            <p className="admin-setup__note">Keep credentials only in your local, Git-ignored environment file. Do not share them.</p>
          </>
        )}
      </div>
      <style>{`
        :root { color-scheme: dark; }
        * { box-sizing: border-box; }
        body { margin: 0; min-width: 320px; background: #09090d; color: #f4f0e8; font-family: "Segoe UI", Arial, sans-serif; }
        .admin-setup { min-height: 100vh; display: grid; place-items: center; padding: 2rem 1.25rem; background: radial-gradient(ellipse at 78% 16%, rgb(170 162 199 / 10%), transparent 37%), #09090d; }
        .admin-setup__card { width: min(100%, 660px); padding: clamp(1.5rem, 5vw, 3.5rem); border: 1px solid rgb(244 240 232 / 15%); background: rgb(17 17 22 / 92%); }
        .admin-setup__moon { width: 34px; height: 34px; color: #ebd49a; }
        .admin-setup__eyebrow { margin: 1.4rem 0 1rem; color: #aaa7a2; font-size: .65rem; font-weight: 600; letter-spacing: .16em; }
        h1 { margin: 0; font-family: Georgia, serif; font-size: clamp(3rem, 9vw, 5.7rem); font-weight: 400; letter-spacing: -.06em; line-height: .96; }
        h1 em { color: #ebd49a; }
        .admin-setup__body { max-width: 55ch; margin: 1.5rem 0; color: #c7c2b9; font-size: .92rem; line-height: 1.75; }
        ol { display: grid; gap: .9rem; margin: 0; padding-left: 1.3rem; color: #f4f0e8; font-size: .82rem; line-height: 1.7; }
        li::marker { color: #ebd49a; }
        .admin-setup a { display: inline-block; margin-top: 1rem; color: #ebd49a; text-underline-offset: .2em; }
        code { padding: .12rem .3rem; border: 1px solid rgb(235 212 154 / 18%); color: #ebd49a; font-size: .9em; overflow-wrap: anywhere; }
        a { color: #ebd49a; text-underline-offset: .2em; }
        .admin-setup__note { margin: 1.6rem 0 0; padding-top: 1rem; border-top: 1px solid rgb(244 240 232 / 12%); color: #aaa7a2; font-size: .7rem; line-height: 1.6; }
      `}</style>
    </main>
  );
}
