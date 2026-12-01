export type LegalSection = { title: string; paragraphs: string[] };

export function LegalPage({ title, sections }: { title: string; sections: LegalSection[] }) {
  return (
    <article className="section">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <p className="border-l-4 border-amber-500 bg-amber-50 p-4 font-medium text-ink">
          Draft for legal review. This text has not been approved by legal counsel. Items in [square brackets] must be completed before publication.
        </p>
        <h1 className="mt-10 text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 text-sm">Effective date: [Insert date]</p>
        {sections.map((section) => (
          <section key={section.title} className="mt-10">
            <h2 className="text-xl font-semibold">{section.title}</h2>
            {section.paragraphs.map((text) => <p key={text} className="mt-3 leading-relaxed">{text}</p>)}
          </section>
        ))}
      </div>
    </article>
  );
}
