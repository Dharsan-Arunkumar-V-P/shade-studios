"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function GoogleLogoutButton() {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  async function logout() {
    setPending(true);
    setError("");

    try {
      const response = await fetch("/api/auth/google/logout", {
        method: "POST",
        credentials: "same-origin",
      });
      if (!response.ok) {
        throw new Error("Sign out could not be completed. Please try again.");
      }
      router.replace("/admin/login");
    } catch (logoutError) {
      setError(logoutError instanceof Error ? logoutError.message : "Sign out could not be completed.");
      setPending(false);
    }
  }

  return (
    <div className="shade-admin-logout">
      <button type="button" onClick={logout} disabled={pending}>
        {pending ? "Signing out…" : "Sign out"}
      </button>
      {error ? <span role="alert">{error}</span> : null}
    </div>
  );
}
