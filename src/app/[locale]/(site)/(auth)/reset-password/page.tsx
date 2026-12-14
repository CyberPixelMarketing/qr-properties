import { redirect } from "next/navigation";

// Accounts are Google-only, so there is no password to recover.
export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect(`/${locale}/login`);
}
