import type { ReactNode } from "react";

export function LegalPage({
  title,
  summary,
  sections,
}: {
  title: string;
  summary: string;
  sections: { heading: string; body: ReactNode }[];
}) {
  return (
    <article className="section">
      <div className="shell prose">
        <h1>{title}</h1>
        <p className="section__lead">{summary}</p>
        {sections.map((section) => (
          <section key={section.heading}>
            <h2>{section.heading}</h2>
            <p>{section.body}</p>
          </section>
        ))}
      </div>
    </article>
  );
}
