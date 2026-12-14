"use client";

import { useTranslations } from "next-intl";
import { Mail, Phone, WhatsApp } from "@/components/icons";
import { telHref, waHref } from "@/lib/contact";
import { buttonClass, cn } from "@/components/ui";
import type { Advertiser } from "./types";

export function WhatsAppIcon({ className }: { className?: string }) {
  return <WhatsApp className={className} aria-hidden />;
}

/**
 * Contact buttons: WhatsApp (green) + Call (outline / secondary), optional email.
 * `variant="bar"` mirrors the details bottom bar (WhatsApp + secondary Call, equal widths).
 */
export function ContactButtons({
  advertiser,
  waText,
  variant = "card",
  showEmail = true,
  className,
}: {
  advertiser: Advertiser;
  waText?: string;
  variant?: "card" | "bar";
  showEmail?: boolean;
  compact?: boolean;
  className?: string;
}) {
  const t = useTranslations("public");
  return (
    <div className={cn("flex gap-2.5", className)}>
      {advertiser.whatsapp && (
        <a
          href={waHref(advertiser.whatsapp, waText)}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClass("whatsapp", "min-w-0 flex-1")}
        >
          <WhatsApp className="size-[18px]" aria-hidden />
          {t("whatsapp")}
        </a>
      )}
      {advertiser.phone && (
        <a href={telHref(advertiser.phone)} className={buttonClass(variant === "bar" ? "secondary" : "outline", "min-w-0 flex-1")}>
          <Phone className="size-[18px]" aria-hidden />
          {t("call")}
        </a>
      )}
      {showEmail && advertiser.email && (
        <a
          href={`mailto:${advertiser.email}`}
          className={buttonClass("outline", "w-11 shrink-0 px-0")}
          aria-label={t("email")}
          title={t("email")}
        >
          <Mail className="size-5" aria-hidden />
        </a>
      )}
    </div>
  );
}

/**
 * Shown in place of the price when the advertiser left it empty:
 * "Ask for the price" with WhatsApp / Call chips that open a pre-filled chat or the dialer.
 */
export function RequestPrice({
  advertiser,
  title,
  url,
  size = "lg",
  className,
}: {
  advertiser: Advertiser;
  title: string;
  url: string;
  size?: "lg" | "sm";
  className?: string;
}) {
  const t = useTranslations("public");
  const chip =
    "inline-flex min-h-8 items-center gap-1 rounded-full px-2.5 text-[12px] font-semibold leading-none transition";
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1.5", className)}>
      <span className={cn("font-bold text-brand", size === "lg" ? "text-[17px] leading-8" : "text-[14px] leading-6")}>
        {t("requestPrice")}
      </span>
      {(advertiser.whatsapp || advertiser.phone) && (
        <span className="inline-flex gap-1.5">
          {advertiser.whatsapp && (
            <a
              href={waHref(advertiser.whatsapp, t("waPriceMessage", { title, url }))}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(chip, "bg-whatsapp/10 text-whatsapp hover:bg-whatsapp/20")}
            >
              <WhatsApp className="size-3.5" aria-hidden />
              {t("whatsapp")}
            </a>
          )}
          {advertiser.phone && (
            <a href={telHref(advertiser.phone)} className={cn(chip, "bg-sky-soft text-brand hover:bg-[#eedadf]")}>
              <Phone className="size-3.5" aria-hidden />
              {t("call")}
            </a>
          )}
        </span>
      )}
    </div>
  );
}
