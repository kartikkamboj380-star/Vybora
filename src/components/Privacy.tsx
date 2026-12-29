import { Pill, Section, SectionHeading } from "@/components/ui";
import { permissions } from "@/data/site";

export function Privacy() {
  return (
    <Section id="privacy">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Privacy & permissions"
            title="Nothing is measured, nothing is sold"
            body="The dependency list contains no advertising SDK, no analytics SDK and no crash-reporting SaaS. What the app stores, it stores on your device."
          />

          <div className="mt-6 flex flex-wrap gap-2">
            <Pill tone="mint">No ad SDKs</Pill>
            <Pill tone="mint">No analytics SDKs</Pill>
            <Pill>No account required</Pill>
          </div>

          <div className="mt-6 space-y-4 text-sm leading-relaxed text-text-muted">
            <p>
              Signing in stores your session cookie and any linked tokens in the app&apos;s private
              DataStore. Those files are excluded from Android cloud backup and device-to-device
              transfer, so a session never rides along to another device.
            </p>
            <p>
              Network traffic goes to the services you actually use — the streaming catalogue,
              lyrics providers, and any self-hosted Jellyfin or Navidrome server you configure.
              Public endpoints use HTTPS and WSS. Plain HTTP stays permitted only so a self-hosted
              server on your own network keeps working, which is also why it is called out here
              instead of being hidden.
            </p>
            <p>
              Listening history, play counts and the wrapped-style summary are computed on the
              device and never uploaded.
            </p>
          </div>
        </div>

        <div className="card overflow-hidden">
          <div className="border-b border-line-soft px-5 py-4">
            <h3 className="text-sm font-semibold text-text">Permissions and why they exist</h3>
            <p className="mt-1 text-xs text-text-dim">
              Every permission in the manifest is used by a feature. Optional ones can stay denied.
            </p>
          </div>
          <ul className="divide-y divide-line-soft">
            {permissions.map((permission) => (
              <li key={permission.name} className="grid gap-1 px-5 py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-4">
                <span className="text-sm font-medium text-text">{permission.name}</span>
                <span className="text-sm leading-relaxed text-text-muted">{permission.why}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
