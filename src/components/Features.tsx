import { Icon } from "@/components/Icons";
import { Pill, Section, SectionHeading } from "@/components/ui";
import { features } from "@/data/site";

export function Features() {
  return (
    <Section id="features">
      <SectionHeading
        eyebrow="What is inside"
        title="Everything you expect, nothing you don't"
        body="Each item below is implemented in the app today. No roadmap promises and no premium tiers — the same build for everyone."
      />

      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature) => (
          <li
            key={feature.title}
            className="group relative rounded-2xl border border-line-soft bg-surface/50 p-5 transition duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:bg-surface"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="inline-flex size-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-accent-bright transition group-hover:border-accent/40 group-hover:text-accent">
                <Icon name={feature.icon} />
              </span>
              {feature.tag ? <Pill>{feature.tag}</Pill> : null}
            </div>
            <h3 className="mt-4 text-[15px] font-semibold tracking-[-0.01em] text-text">
              {feature.title}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-text-muted">{feature.body}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
