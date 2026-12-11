import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState, type ComponentType, type FormEvent, type ReactNode } from "react";
import {
  BriefcaseBusiness,
  Check,
  CircleDollarSign,
  FileStack,
  Loader2,
  Lock,
  Mail,
  MapPinned,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/use-auth";
import { BrandLockup } from "@/components/brand-lockup";
import { PasswordVisibilityInput } from "@/components/password-visibility-input";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { lovable } from "@/integrations/lovable";

export const Route = createFileRoute("/auth")({
  component: AuthPage,
  head: () => ({
    meta: [
      { title: "Sign In to Agent Business Tracker" },
      {
        name: "description",
        content:
          "Sign in or create your Agent Business Tracker account to manage real estate deals, commissions, bookkeeping, and mileage.",
      },
      { property: "og:title", content: "Sign In to Agent Business Tracker" },
      {
        property: "og:description",
        content:
          "Sign in or start your 14-day free trial with the real estate business tracker built for agents.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
});

export function AuthPage({ initialMode = "signin" }: { initialMode?: "signin" | "signup" }) {
  const nav = useNavigate();
  const { user, loading: authLoading } = useAuth();
  const [mode, setMode] = useState<"signin" | "signup">(initialMode);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [hasConsent, setHasConsent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const busy = loading || oauthLoading;

  const nextDest = (() => {
    if (typeof window === "undefined") return "/";
    const p = new URLSearchParams(window.location.search).get("next");
    return p && p.startsWith("/") ? p : "/";
  })();

  useEffect(() => {
    if (authLoading || !user) return;
    nav({ to: nextDest as any, replace: true });
  }, [authLoading, user, nav, nextDest]);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (busy) return;

    setError(null);
    setInfo(null);

    if (mode === "signup" && !hasConsent) {
      setError("Please confirm that you agree to the Terms and Conditions and Privacy Policy.");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
            data: { display_name: name || email.split("@")[0] },
          },
        });
        if (error) throw error;
        setInfo("Check your email to confirm your account, then sign in.");
        setMode("signin");
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        nav({ to: nextDest as any });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  async function signInWithGoogle() {
    setError(null);
    setInfo(null);

    if (mode === "signup" && !hasConsent) {
      const message =
        "Please confirm that you agree to the Terms and Conditions and Privacy Policy.";
      setError(message);
      toast.error(message);
      return;
    }

    setOauthLoading(true);
    try {
      if (typeof window === "undefined") {
        throw new Error("Google sign-in is only available in the browser.");
      }

      const result = await lovable.auth.signInWithOAuth("google", {
        redirect_uri: window.location.origin,
      });

      if (result.error) throw result.error;
    } catch (err) {
      const message = err instanceof Error ? err.message : "Google sign-in failed";
      setError(message);
      toast.error(message);
      setOauthLoading(false);
    }
  }

  return (
    <main className="flex min-h-dvh flex-col bg-background lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
      <div className="order-1 mx-4 mt-4 flex items-center justify-center gap-2 rounded-md border border-spotlight-gold/40 bg-spotlight px-4 py-3 text-center text-xs font-semibold text-spotlight-copy lg:hidden">
        <Sparkles aria-hidden="true" className="h-4 w-4 shrink-0 text-spotlight-gold" />
        <span>14-Day Free Trial • Full Access Included</span>
      </div>

      <section className="order-3 auth-showcase-surface text-spotlight-copy lg:order-1 lg:min-h-dvh">
        <div className="mx-auto flex max-w-2xl flex-col gap-7 px-5 py-10 sm:px-8 lg:min-h-dvh lg:justify-center lg:px-11 lg:py-12 xl:px-16">
          <header className="flex flex-wrap items-center justify-between gap-4">
            <BrandLockup
              variant="dark"
              logoClassName="h-12 w-12 sm:h-14 sm:w-14"
              taglineClassName="text-xs"
            />
            <div className="inline-flex items-center gap-2 rounded-full border border-spotlight-gold/50 bg-spotlight-gold/10 px-3 py-2 text-[10px] font-semibold text-spotlight-gold sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-spotlight-gold" aria-hidden="true" />
              <span>14-DAY FREE TRIAL</span>
              <span aria-hidden="true">•</span>
              <span>FULL ACCESS</span>
            </div>
          </header>

          <div className="space-y-3">
            <h1 className="max-w-xl font-display text-3xl font-semibold leading-tight text-spotlight-highlight sm:text-4xl">
              Run Your Real Estate Business Like a Top Producer.
            </h1>
            <p className="max-w-xl text-sm leading-6 text-spotlight-copy/80 sm:text-base">
              Get full, unrestricted access to every tool inside Agent Business Tracker for 14
              days—with no credit card required to start.
            </p>
          </div>

          <TrialDashboardPreview />

          <div className="space-y-4">
            <h2 className="font-display text-xl font-semibold text-spotlight-highlight">
              What&apos;s Included in Your 14-Day Free Trial
            </h2>
            <ul className="space-y-4">
              <TrialFeature
                title="Deals, Commissions & Pipeline Tracker"
                description="Track active listings, pending contracts, broker splits, and net take-home payouts automatically."
              />
              <TrialFeature
                title="Bookkeeping, Expenses & Mileage Logs"
                description="Stay tax-ready year-round with categorized operating deductions and IRS mileage tracking."
              />
              <TrialFeature
                title="Listings, Media & Document Vault"
                description="Manage property inventory, listing photos, contracts, and compliance disclosures in one hub."
              />
              <TrialFeature
                title="Pocket Broker AI Included ($0 Extra)"
                description="24/7 on-demand real estate AI mentor built directly into your dashboard for instant contract and client scenario answers."
              />
              <TrialFeature
                title="Unlimited Client & Task Management"
                description="Keep every buyer, seller, and closing deadline organized without messy spreadsheets."
              />
            </ul>
          </div>

          <div className="grid gap-4 border-t border-spotlight-copy/15 pt-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-spotlight-copy/70">Due Today</p>
              <p className="mt-1 text-xl font-semibold tabular-nums text-spotlight-highlight">$0.00</p>
              <p className="text-xs text-spotlight-copy/70">Full access for 14 days</p>
            </div>
            <div>
              <p className="text-xs font-medium text-spotlight-copy/70">After Trial</p>
              <p className="mt-1 text-xl font-semibold text-spotlight-highlight">$19.99/month</p>
              <p className="text-xs text-spotlight-copy/70">Cancel anytime in one click</p>
            </div>
          </div>
        </div>
      </section>

      <section className="order-2 flex w-full flex-1 items-center px-4 py-8 sm:px-6 lg:order-2 lg:min-h-dvh lg:px-10 lg:py-12 xl:px-16">
        <div className="mx-auto w-full max-w-md">
          <BrandLockup
            className="mb-6 justify-center lg:hidden"
            logoClassName="h-10 w-10"
            taglineClassName="text-xs"
          />

          <div className="rounded-lg border border-border bg-card p-6 shadow-card sm:p-8">
            <div className="mb-6">
              <h2 className="font-display text-2xl font-semibold">
                {mode === "signin" ? "Welcome back" : "Start your 14-day free trial"}
              </h2>
              <p className="mt-1 text-sm leading-5 text-muted-foreground">
                {mode === "signin"
                  ? "Sign in to your books, mileage and clients."
                  : "Create your account in seconds. No credit card required."}
              </p>
            </div>

            <Button
              type="button"
              variant="outline"
              onClick={signInWithGoogle}
              disabled={busy}
              className="mb-3 w-full"
            >
              {oauthLoading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#EA4335"
                    d="M12 11v3.2h5.5c-.2 1.4-1.7 4.1-5.5 4.1-3.3 0-6-2.7-6-6.1s2.7-6.1 6-6.1c1.9 0 3.1.8 3.8 1.5l2.6-2.5C16.8 3.6 14.6 2.7 12 2.7 6.9 2.7 2.8 6.8 2.8 12s4.1 9.3 9.2 9.3c5.3 0 8.8-3.7 8.8-9 0-.6-.1-1.1-.2-1.6H12z"
                  />
                </svg>
              )}
              {oauthLoading ? "Connecting to Google..." : "Continue with Google"}
            </Button>

            <div className="relative my-4 text-center text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
              <span className="relative z-10 bg-card px-3">OR WITH EMAIL</span>
              <div className="absolute inset-x-0 top-1/2 border-t border-border" />
            </div>

            <form onSubmit={onSubmit} className="space-y-4">
              {mode === "signup" && (
                <Field label="Name">
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your full name"
                    className="w-full rounded-md border border-input bg-background px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                </Field>
              )}
              <Field label="Email" icon={Mail}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="w-full rounded-md border border-input bg-background py-2.5 pl-9 pr-3 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Field>
              <Field label="Password" icon={Lock}>
                <PasswordVisibilityInput
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="w-full rounded-md border border-input bg-background py-2.5 pl-9 text-sm text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                />
              </Field>

              {mode === "signup" && (
                <label className="flex items-start gap-3 rounded-md border border-border bg-background px-3 py-3 text-xs leading-relaxed text-muted-foreground">
                  <input
                    type="checkbox"
                    checked={hasConsent}
                    onChange={(e) => setHasConsent(e.target.checked)}
                    className="mt-0.5 h-4 w-4 shrink-0 rounded border-border accent-primary focus:ring-primary"
                  />
                  <span>
                    I have read and agree to the{" "}
                    <Link
                      to="/terms-and-conditions"
                      target="_blank"
                      className="font-medium text-foreground underline underline-offset-4"
                    >
                      Terms and Conditions
                    </Link>{" "}
                    and{" "}
                    <Link
                      to="/privacy-policy"
                      target="_blank"
                      className="font-medium text-foreground underline underline-offset-4"
                    >
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>
              )}

              {error && (
                <div role="alert" className="rounded-md bg-destructive/10 px-3 py-2 text-xs text-destructive">
                  {error}
                </div>
              )}
              {info && (
                <div role="status" className="rounded-md bg-success/10 px-3 py-2 text-xs text-success">
                  {info}
                </div>
              )}

              <Button
                type="submit"
                disabled={busy || (mode === "signup" && !hasConsent)}
                className="w-full"
              >
                {loading && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "signin" ? "Sign in" : "Start Free Trial"}
              </Button>
              {mode === "signup" && (
                <p className="text-center text-xs text-muted-foreground">
                  No credit card required upfront.
                </p>
              )}
            </form>

            <div className="mt-6 space-y-3 text-center text-sm text-muted-foreground">
              <div>
                {mode === "signin" ? (
                  <>
                    New here?{" "}
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      onClick={() => setMode("signup")}
                      className="h-auto min-h-0 p-0 font-medium text-foreground"
                    >
                      Create an account
                    </Button>
                  </>
                ) : (
                  <>
                    Already have an account?{" "}
                    <Button
                      type="button"
                      variant="link"
                      size="sm"
                      onClick={() => setMode("signin")}
                      className="h-auto min-h-0 p-0 font-medium text-foreground"
                    >
                      Sign in
                    </Button>
                  </>
                )}
              </div>
              {mode === "signin" && (
                <div>
                  <Link
                    to="/forgot-password"
                    className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  >
                    Forgot your password?
                  </Link>
                </div>
              )}
            </div>

            {mode === "signup" && (
              <div className="mt-4 text-center text-xs text-muted-foreground">
                By continuing you agree to our{" "}
                <Link
                  to="/terms-and-conditions"
                  target="_blank"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Terms
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy-policy"
                  target="_blank"
                  className="underline underline-offset-4 hover:text-foreground"
                >
                  Privacy Policy
                </Link>
                .
              </div>
            )}
          </div>

          <div className="mt-5 text-center">
            <Link to="/landing" className="text-xs text-muted-foreground hover:text-foreground">
              Back to home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

function TrialDashboardPreview() {
  return (
    <section
      aria-label="Agent Business Tracker dashboard preview"
      className="rounded-lg border border-spotlight-copy/15 bg-spotlight-elevated/80 p-4 shadow-elevated backdrop-blur-md sm:p-5"
    >
      <div className="mb-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-spotlight-gold/10 text-spotlight-gold">
            <BriefcaseBusiness aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-sm font-semibold text-spotlight-highlight">Agent Snapshot</p>
            <p className="text-[10px] text-spotlight-copy/70">Everything in one place</p>
          </div>
        </div>
        <span className="rounded-full border border-spotlight-copy/15 px-2.5 py-1 text-[10px] font-medium text-spotlight-copy/75">
          PREVIEW
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <SnapshotStat icon={TrendingUp} label="Active Pipeline" value="$2.37M" />
        <SnapshotStat icon={CircleDollarSign} label="Net Commission" value="$39,740" />
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-spotlight-copy/15 pt-3">
        <div className="flex items-center gap-2">
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-spotlight-gold/10 text-spotlight-gold">
            <MapPinned aria-hidden="true" className="h-4 w-4" />
          </span>
          <div>
            <p className="text-xs font-medium text-spotlight-highlight">Tax Deductions Logged</p>
            <p className="text-[10px] text-spotlight-copy/70">Mileage and expenses together</p>
          </div>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-spotlight-gold/10 px-2.5 py-1.5 text-[10px] font-medium text-spotlight-gold">
          <Sparkles aria-hidden="true" className="h-3.5 w-3.5" />
          Pocket Broker AI: Active
        </span>
      </div>
    </section>
  );
}

function SnapshotStat({
  icon: Icon,
  label,
  value,
}: {
  icon: ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="min-w-0 border-l-2 border-spotlight-gold/60 pl-3">
      <p className="text-[10px] text-spotlight-copy/70">{label}</p>
      <div className="mt-1 flex items-center gap-1.5 text-spotlight-highlight">
        <Icon aria-hidden="true" className="h-3.5 w-3.5 shrink-0 text-spotlight-gold" />
        <span className="text-base font-semibold tabular-nums sm:text-lg">{value}</span>
      </div>
    </div>
  );
}

function TrialFeature({ title, description }: { title: string; description: string }) {
  return (
    <li className="flex items-start gap-3">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-spotlight-gold/15 text-spotlight-gold">
        <Check aria-hidden="true" className="h-3.5 w-3.5" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm font-semibold leading-5 text-spotlight-highlight">{title}</span>
        <span className="mt-0.5 block text-xs leading-5 text-spotlight-copy/75">{description}</span>
      </span>
    </li>
  );
}

function Field({
  label,
  icon: Icon,
  children,
}: {
  label: string;
  icon?: ComponentType<{ className?: string }>;
  children: ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground">{label}</span>
      <span className="relative block">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
          />
        )}
        {children}
      </span>
    </label>
  );
}