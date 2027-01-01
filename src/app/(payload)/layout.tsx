import config from "@payload-config";
import "@payloadcms/next/css";
import { Poppins } from "next/font/google";
import type { ServerFunctionClient } from "payload";
import { handleServerFunctions, RootLayout } from "@payloadcms/next/layouts";
import { importMap } from "./admin/importMap.js";
import "./custom.scss";
import { AdminSetupRequired } from "@/components/admin/setup-required";

const adminPoppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "600"],
  display: "swap",
  variable: "--font-admin-ui",
});

type PayloadLayoutProps = { children: React.ReactNode };

const serverFunction: ServerFunctionClient = async args => {
  "use server";
  return handleServerFunctions({ ...args, config, importMap });
};

export default function PayloadAdminLayout({ children }: PayloadLayoutProps) {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) {
    return (
      <html lang="en">
        <head>
          <meta name="robots" content="noindex, nofollow, noarchive" />
          <title>Admin setup required — Shade Studios</title>
        </head>
        <body>
          <AdminSetupRequired />
        </body>
      </html>
    );
  }

  return (
    <RootLayout config={config} htmlProps={{ className: adminPoppins.variable }} importMap={importMap} serverFunction={serverFunction}>
      {children}
    </RootLayout>
  );
}
