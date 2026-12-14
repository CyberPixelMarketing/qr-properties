import { Card } from "@/components/ui";

/** Simple bilingual legal page (privacy / terms) used by the Google sign-in consent screen. */
export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string }[] }) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:py-12">
      <Card className="space-y-5 p-6 sm:p-8">
        <div>
          <h1 className="text-2xl font-bold text-navy">{title}</h1>
          <p className="mt-1 text-sm text-muted">{updated}</p>
        </div>
        {sections.map((s) => (
          <section key={s.h} className="space-y-1.5">
            <h2 className="text-lg font-semibold text-ink">{s.h}</h2>
            <p className="whitespace-pre-line leading-7 text-text">{s.p}</p>
          </section>
        ))}
      </Card>
    </div>
  );
}
