import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/legal-page";

const CONTENT = {
  ar: {
    title: "شروط الاستخدام",
    updated: "آخر تحديث: 14 ديسمبر 2026",
    sections: [
      { h: "الخدمة", p: "فريج هيلز تتيح للمعلنين نشر عقاراتهم في صفحة واحدة مع كود QR، وتتيح للزوار تصفحها والتواصل مع المعلن مباشرة." },
      { h: "الحساب", p: "التسجيل يتم بحساب Google فقط. أنت مسؤول عن نشاط حسابك." },
      { h: "مسؤولية المعلن", p: "المعلن مسؤول عن صحة الإعلانات والأسعار والصور، وعن امتلاكه الحق في نشرها، وعن التزامه بأنظمة الإعلان العقاري في الإمارات." },
      { h: "المحتوى المرفوض", p: "يحق لنا إخفاء أي إعلان أو إيقاف أي حساب ينشر محتوى مضلل أو مخالف أو ليس من حقه." },
      { h: "التواصل والتعامل", p: "التعامل بين الزائر والمعلن يتم مباشرة بينهم، والمنصة ليست طرفاً في أي اتفاق بيع أو إيجار." },
      { h: "القانون", p: "تخضع هذه الشروط لقوانين دولة الإمارات العربية المتحدة ومحاكم دبي." },
    ],
  },
  en: {
    title: "Terms of Service",
    updated: "Last updated: 14 December 2026",
    sections: [
      { h: "The service", p: "FreejHills lets advertisers publish their properties on one page with a QR code, and lets visitors browse them and contact the advertiser directly." },
      { h: "Your account", p: "Sign-up is with a Google account only. You are responsible for activity on your account." },
      { h: "Advertiser responsibility", p: "Advertisers are responsible for the accuracy of their listings, prices and photos, for having the right to publish them, and for following UAE real-estate advertising rules." },
      { h: "Content we remove", p: "We may hide any listing or suspend any account that publishes misleading, unlawful or infringing content." },
      { h: "Dealings", p: "Any deal is made directly between the visitor and the advertiser; the platform is not a party to any sale or rental agreement." },
      { h: "Law", p: "These terms are governed by the laws of the United Arab Emirates and the courts of Dubai." },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: CONTENT[locale === "en" ? "en" : "ar"].title };
}

export default async function TermsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage {...CONTENT[locale === "en" ? "en" : "ar"]} />;
}
