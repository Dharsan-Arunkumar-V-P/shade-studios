import { withPayload } from "@payloadcms/next/withPayload";

const nextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default withPayload(nextConfig);
