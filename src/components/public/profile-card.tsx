import { getFormatter, getTranslations } from "next-intl/server";
import { BadgeCheck, Building2, ChevronDown, Person } from "@/components/icons";
import type { PublicProfile } from "@/lib/public-data";
import { ContactButtons } from "./contact-buttons";
import type { Advertiser } from "./types";

/**
 * Collapsible advertiser header. Closed: just the advertiser's name with a dropdown arrow,
 * so the listings are visible straight after a QR scan. Open: the full Figma S80 profile
 * (type · member since, bio, credential pills, stats, contact) plus whatever is passed as children.
 */
export async function ProfileCard({
  profile,
  links,
  advertiser,
  stats,
  children,
}: {
  profile: PublicProfile;
  links: { id: string; label: string; url: string }[];
  advertiser: Advertiser;
  stats: { rent: number; sale: number; active: number };
  children?: React.ReactNode;
}) {
  const t = await getTranslations("public");
  const format = await getFormatter();
  const since = format.dateTime(new Date(profile.created_at), { month: "long", year: "numeric" });
  const AvatarIcon = profile.account_type === "office" ? Building2 : Person;

  return (
    <details className="group rounded-card bg-white shadow-card">
      <summary className="flex cursor-pointer list-none items-center gap-3 p-3 [&::-webkit-details-marker]:hidden">
        <div className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-brand text-white">
          {advertiser.logoUrl ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={advertiser.logoUrl} alt="" className="size-full bg-white object-contain" />
          ) : (
            <AvatarIcon className="size-5" aria-hidden />
          )}
        </div>
        <h1 className="line-clamp-2 min-w-0 flex-1 text-[17px] font-semibold leading-6 text-ink">{profile.display_name}</h1>
        <span className="grid size-9 shrink-0 place-items-center rounded-full bg-sky-soft text-brand">
          <ChevronDown className="size-5 transition group-open:rotate-180" aria-hidden />
          <span className="sr-only">{t("moreInfo")}</span>
        </span>
      </summary>

      <div className="space-y-3.5 border-t border-divider p-4">
        <p className="text-[13px] leading-[22px] text-muted">
          {profile.account_type === "office" ? t("officeType") : t("individualType")} · {t("memberSince", { date: since })}
        </p>

        {profile.bio && <p className="text-[13px] leading-[22px] text-text">{profile.bio}</p>}

        {links.length > 0 && (
          <ul className="flex flex-wrap gap-1.5" aria-label={t("verified")}>
            {links.map((l) => (
              <li key={l.id}>
                <a
                  href={l.url}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="inline-flex items-center gap-1 rounded-full bg-success-soft px-2 py-0.5 text-[11px] font-medium leading-[18px] text-success hover:underline"
                >
                  <BadgeCheck className="size-3" aria-hidden />
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        )}

        <dl className="grid grid-cols-3 gap-2 text-center">
          {[
            { n: stats.active, label: t("statActive") },
            { n: stats.sale, label: t("statSale") },
            { n: stats.rent, label: t("statRent") },
          ].map((s) => (
            <div key={s.label} className="flex flex-col-reverse rounded-xl bg-page py-2.5">
              <dt className="text-[11px] font-medium leading-[18px] text-muted">{s.label}</dt>
              <dd className="text-xl font-bold leading-8 text-brand">{s.n}</dd>
            </div>
          ))}
        </dl>

        <ContactButtons advertiser={advertiser} />
        {children}
      </div>
    </details>
  );
}
