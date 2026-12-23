import { redirect } from "next/navigation";

// Owner bootstrap is a local CLI operation; never present an unauthenticated signup form.
export default function DisabledRegistrationPage(): never {
  redirect("/admin/login?registration=disabled");
}
