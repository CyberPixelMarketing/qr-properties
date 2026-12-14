import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { requireUser } from "@/lib/auth";
import { Card, buttonClass } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { Building2, ChevronLeft, Home, Layers } from "@/components/icons";
import { ListingForm } from "@/components/listings/listing-form";

export default async function NewListingPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ kind?: string; building?: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { kind: rawKind, building } = await searchParams;
  const { supabase, profile } = await requireUser(locale);
  const t = await getTranslations("listings");

  // Step 1 — "Add listing" chooser: new apartment, new building, or an apartment inside an existing building.
  if (!building && rawKind !== "apartment" && rawKind !== "building") {
    const { data: buildings } = await supabase
      .from("listings")
      .select("id,title,address_text")
      .eq("owner_id", profile.id)
      .eq("kind", "building")
      .order("created_at", { ascending: false });

    // Step 2 for the third option — pick which building.
    if (rawKind === "unit") {
      return (
        <div className="space-y-4">
          <h1 className="text-2xl font-bold text-navy">{t("pickBuilding")}</h1>
          {(buildings ?? []).length === 0 ? (
            <Card className="py-10 text-center">
              <p className="text-muted">{t("noBuildingsYet")}</p>
              <Link href="/dashboard/listings/new?kind=building" className={buttonClass("primary", "mt-4")}>
                <Building2 className="size-4" aria-hidden />
                {t("chooseBuilding")}
              </Link>
            </Card>
          ) : (
            <ul className="space-y-2">
              {buildings!.map((b) => (
                <li key={b.id}>
                  <Link
                    href={`/dashboard/listings/new?building=${b.id}`}
                    className="flex items-center gap-3 rounded-card bg-white p-4 shadow-card hover:ring-2 hover:ring-brand/30"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sky-soft text-brand">
                      <Building2 className="size-5" aria-hidden />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-semibold text-ink">{b.title}</span>
                      {b.address_text && <span className="block truncate text-[13px] text-muted">{b.address_text}</span>}
                    </span>
                    <ChevronLeft className="size-5 shrink-0 text-muted ltr:rotate-180" aria-hidden />
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      );
    }

    const options = [
      { href: "/dashboard/listings/new?kind=apartment", icon: Home, title: t("chooseApartment"), body: t("chooseApartmentBody") },
      { href: "/dashboard/listings/new?kind=building", icon: Building2, title: t("chooseBuilding"), body: t("chooseBuildingBody") },
      { href: "/dashboard/listings/new?kind=unit", icon: Layers, title: t("chooseUnit"), body: t("chooseUnitBody") },
    ];
    return (
      <div className="space-y-4">
        <h1 className="text-2xl font-bold text-navy">{t("addListing")}</h1>
        <p className="text-muted">{t("chooseType")}</p>
        <ul className="grid gap-3 md:grid-cols-3">
          {options.map(({ href, icon: Icon, title, body }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-full items-center gap-3.5 rounded-card bg-white p-4 shadow-card hover:ring-2 hover:ring-brand/30 md:flex-col md:items-start md:p-5"
              >
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-sky-soft text-brand">
                  <Icon className="size-6" aria-hidden />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold text-ink">{title}</span>
                  <span className="block text-[13px] leading-[22px] text-muted">{body}</span>
                </span>
                <ChevronLeft className="size-5 shrink-0 text-muted md:hidden ltr:rotate-180" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    );
  }

  const kind = building ? "unit" : rawKind === "building" ? "building" : "apartment";
  let buildingName: string | null = null;
  let buildingAddress: string | null = null;
  if (kind === "unit") {
    const { data: b } = await supabase
      .from("listings")
      .select("id,title,kind,address_text")
      .eq("id", building!)
      .eq("owner_id", profile.id)
      .maybeSingle();
    if (!b || b.kind !== "building") notFound();
    buildingName = b.title;
    buildingAddress = b.address_text;
  }

  const heading = kind === "unit" ? t("newUnit") : kind === "building" ? t("newBuilding") : t("newApartment");

  return (
    <Card className="p-5 sm:p-8">
      <h1 className="mb-6 text-2xl font-bold text-navy">{heading}</h1>
      <ListingForm
        mode="create"
        ownerId={profile.id}
        buildingName={buildingName}
        images={[]}
        values={{
          id: crypto.randomUUID(),
          kind,
          building_id: kind === "unit" ? building! : null,
          purpose: kind === "building" ? null : "sale",
          status: "draft",
          title: "",
          description: null,
          price_aed: null,
          bedrooms: null,
          bathrooms: null,
          area_sqft: null,
          maps_url: null,
          lat: null,
          lng: null,
          address_text: buildingAddress,
        }}
      />
    </Card>
  );
}
