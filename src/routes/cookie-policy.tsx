import { createFileRoute } from "@tanstack/react-router";
import CookiePolicy, { cookiePolicySEO } from "@/pages/CookiePolicy";
import { buildHead } from "@/lib/seo";

export const Route = createFileRoute("/cookie-policy")({
  head: () => buildHead(cookiePolicySEO),
  component: CookiePolicy,
});
