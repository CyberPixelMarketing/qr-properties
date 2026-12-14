"use server";

import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";

// Sign-in and sign-up are Google-only (see auth-form.tsx); only sign-out runs on the server.
export async function signOutAction(fd: FormData) {
  const locale = fd.get("locale") === "en" ? "en" : "ar";
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect(`/${locale}/login`);
}
