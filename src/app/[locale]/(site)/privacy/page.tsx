import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { LegalPage } from "@/components/legal-page";

const CONTENT = {
  ar: {
    title: "سياسة الخصوصية",
    updated: "آخر تحديث: 14 ديسمبر 2026",
    sections: [
      { h: "من نحن", p: "فريج هيلز (FreejHills) منصة تعرض إعلانات العقارات في الإمارات عبر كود QR لكل معلن." },
      { h: "البيانات اللي نجمعها", p: "عند التسجيل بحساب Google نستلم اسمك وبريدك الإلكتروني وصورتك من Google فقط.\nالمعلن يضيف بنفسه بيانات صفحته (الاسم، الشعار، أرقام التواصل) وإعلاناته وصورها." },
      { h: "موقع الزوار", p: "إذا سمح الزائر بالموقع، نستخدمه داخل جهازه فقط لترتيب العقارات من الأقرب. ما نرسل الموقع لسيرفراتنا وما نحفظه." },
      { h: "الإحصائيات", p: "نسجّل أعداد المشاهدات والضغطات على صفحات المعلنين بدون حفظ هوية الزائر، عشان نعرض للمعلن أداء إعلاناته." },
      { h: "مشاركة البيانات", p: "ما نبيع بياناتك. نستخدم مزودي خدمة لتشغيل المنصة (Supabase لقاعدة البيانات، Vercel للاستضافة، Google لتسجيل الدخول)." },
      { h: "حذف الحساب", p: "تقدر تطلب حذف حسابك وكل إعلاناتك بمراسلتنا على cyberpixelfzc@gmail.com." },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: 14 December 2026",
    sections: [
      { h: "Who we are", p: "FreejHills is a platform that shows UAE property listings through one QR code per advertiser." },
      { h: "Data we collect", p: "When you sign in with Google we receive only your name, email address and profile picture from Google.\nAdvertisers add their own page details (name, logo, contact numbers), listings and photos." },
      { h: "Visitor location", p: "If a visitor allows location, it is used only inside their browser to sort listings nearest-first. It is never sent to our servers or stored." },
      { h: "Analytics", p: "We count views and clicks on advertiser pages without storing the visitor's identity, so advertisers can see how their listings perform." },
      { h: "Sharing", p: "We do not sell your data. We use service providers to run the platform (Supabase for the database, Vercel for hosting, Google for sign-in)." },
      { h: "Deleting your account", p: "You can ask us to delete your account and all your listings by emailing cyberpixelfzc@gmail.com." },
    ],
  },
};

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  return { title: CONTENT[locale === "en" ? "en" : "ar"].title };
}

export default async function PrivacyPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  setRequestLocale(locale);
  return <LegalPage {...CONTENT[locale === "en" ? "en" : "ar"]} />;
}
