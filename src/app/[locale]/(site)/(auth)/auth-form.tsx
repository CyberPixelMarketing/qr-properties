"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { createClient } from "@/lib/supabase/client";
import { Alert, Button, Card } from "@/components/ui";
import { BrandLogo } from "@/components/brand-logo";

type Mode = "login" | "signup";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 48 48" className="size-5" aria-hidden>
      <path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z" />
      <path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z" />
    </svg>
  );
}

/** Google-only sign-in / sign-up: the same button creates the account on first use. */
export function AuthForm({ mode, next, initialError }: { mode: Mode; next?: string; initialError?: string }) {
  const t = useTranslations("auth");
  const tc = useTranslations("common");
  const locale = useLocale();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(Boolean(initialError));

  async function signInWithGoogle() {
    setPending(true);
    setError(false);
    const target = next ?? `/${locale}/dashboard`;
    const { error } = await createClient().auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(target)}` },
    });
    if (error) {
      setError(true);
      setPending(false);
    }
  }

  return (
    <Card className="mx-auto w-full max-w-md space-y-5 p-6 text-center sm:p-8">
      <BrandLogo className="mx-auto h-9 w-auto" />
      <div className="space-y-1.5">
        <h1 className="text-2xl font-bold text-navy">{mode === "login" ? t("loginTitle") : t("signupTitle")}</h1>
        <p className="text-sm text-muted">{mode === "login" ? t("loginSubtitle") : t("signupSubtitle")}</p>
      </div>

      {error && <Alert>{tc("error")}</Alert>}

      <Button type="button" variant="outline" className="min-h-12 w-full text-[15px]" onClick={signInWithGoogle} disabled={pending}>
        <GoogleIcon />
        {pending ? tc("loading") : t("google")}
      </Button>

      <p className="text-xs leading-5 text-muted">
        {t("agree")}{" "}
        <Link href="/terms" className="text-brand hover:underline">
          {t("terms")}
        </Link>{" "}
        {t("and")}{" "}
        <Link href="/privacy" className="text-brand hover:underline">
          {t("privacy")}
        </Link>
      </p>

      <p className="text-sm text-muted">
        {mode === "login" ? t("noAccount") : t("haveAccount")}{" "}
        <Link href={mode === "login" ? "/signup" : "/login"} className="font-medium text-brand hover:underline">
          {mode === "login" ? t("signupLink") : t("loginLink")}
        </Link>
      </p>
    </Card>
  );
}
