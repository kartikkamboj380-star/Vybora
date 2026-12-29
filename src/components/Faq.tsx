import { Section, SectionHeading } from "@/components/ui";
import { faqs } from "@/data/site";

export function Faq() {
  return (
    <Section id="faq">
      <SectionHeading
        eyebrow="FAQ"
        title="The questions that actually come up"
        body="Short answers, no marketing language. If something here is wrong, it is a documentation bug worth reporting."
      />

      <div className="mt-10 divide-y divide-line-soft overflow-hidden rounded-2xl border border-line-soft bg-surface/40">
        {faqs.map((faq) => (
          <details key={faq.q} className="group px-5 open:bg-surface/70">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-sm font-medium text-text marker:hidden [&::-webkit-details-marker]:hidden">
              {faq.q}
              <svg
                viewBox="0 0 24 24"
                className="size-4 shrink-0 text-text-dim transition-transform duration-200 group-open:rotate-180"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.8}
                strokeLinecap="round"
                aria-hidden
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="pb-4 pr-8 text-sm leading-relaxed text-text-muted">{faq.a}</p>
          </details>
        ))}
      </div>
    </Section>
  );
}
