import { createFileRoute } from "@tanstack/react-router";
import { AuthPage } from "./auth";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
  head: () => ({
    meta: [
      { title: "Start Your 14-Day Free Trial - Agent Business Tracker" },
      {
        name: "description",
        content:
          "Create your Agent Business Tracker account in seconds and get full access to deal tracking, bookkeeping, mileage, and client management for 14 days.",
      },
      { property: "og:title", content: "Start Your 14-Day Free Trial - Agent Business Tracker" },
      {
        property: "og:description",
        content:
          "Create your account and explore every real estate business tool for 14 days. No credit card required to start.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

function SignupPage() {
  return <AuthPage initialMode="signup" />;
}
