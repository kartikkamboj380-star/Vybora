import { ScreenshotSlot, Section, SectionHeading } from "@/components/ui";
import { screensPending } from "@/data/site";

export function Screens() {
  return (
    <Section id="screenshots">
      <SectionHeading
        eyebrow="Screens"
        title="Real captures, or an honest placeholder"
        body="Vybora does not ship generated or hand-drawn mockups that pretend to be the app. Screenshots below are marked TODO until they are captured from an actual build on a device."
      />

      <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {screensPending.map((label) => (
          <ScreenshotSlot key={label} label={label} />
        ))}
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text-dim">
        Capturing them is a two-command job on any connected device:{" "}
        <code className="rounded-md border border-line-soft bg-surface px-1.5 py-0.5 font-mono text-[12px] text-text-muted">
          adb exec-out screencap -p &gt; home.png
        </code>{" "}
        after opening each screen of a release build. Until that happens, this page stays visibly
        empty rather than misleadingly pretty.
      </p>
    </Section>
  );
}
