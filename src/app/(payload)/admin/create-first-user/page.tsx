import { AdminSetupRequired } from "@/components/admin/setup-required";

// Keep the legacy first-user route informational; only the allowlisted OAuth callback provisions an owner.
export default function DisabledRegistrationPage() {
  return <AdminSetupRequired ownerAccountMissing />;
}
