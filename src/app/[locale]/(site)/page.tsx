import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { buttonClass } from "@/components/ui";
import { HeroSlider } from "@/components/hero-slider";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("landing");

  const slides = [
    { image: "/hero/tower.webp", title: t("title"), body: t("subtitle") },
    { image: "/hero/waterfront.webp", title: t("f1Title"), body: t("f1Body") },
    { image: "/hero/villa.webp", title: t("f2Title"), body: t("f2Body") },
    { image: "/hero/living.webp", title: t("f3Title"), body: t("f3Body") },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-3 sm:pt-6">
      <HeroSlider slides={slides} labels={{ prev: t("prev"), next: t("next"), slide: t("slide") }} />

      {/* Fixed call-to-action: stays put while the slides move */}
      <div className="mt-5 flex flex-col items-center gap-3">
        <Link href="/signup" className={buttonClass("primary", "min-h-13 w-full max-w-sm text-[17px]")}>
          {t("cta")}
        </Link>
        <p className="text-[13px] text-muted">
          {t("haveAccount")}{" "}
          <Link href="/login" className="font-semibold text-brand hover:underline">
            {t("login")}
          </Link>
        </p>
      </div>
    </div>
  );
}
