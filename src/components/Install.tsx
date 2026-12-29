import { ArrowUpRight, GithubMark } from "@/components/Icons";
import { GhostLink, PrimaryLink, Section, SectionHeading } from "@/components/ui";
import { buildCommands, downloadSteps, integrations, release, requirements } from "@/data/site";

export function Install() {
  return (
    <Section id="install">
      <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="Install"
            title="Four steps, about a minute"
            body="Vybora is distributed as a signed APK on GitHub Releases. There is no Play Store listing and no in-app updater, so updates are a manual download."
          />

          <ol className="mt-8 space-y-5">
            {downloadSteps.map((step, index) => (
              <li key={step.title} className="flex gap-4">
                <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full border border-accent/30 bg-accent/10 font-mono text-xs text-accent-bright">
                  {index + 1}
                </span>
                <div>
                  <h3 className="text-sm font-semibold text-text">{step.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-text-muted">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap gap-3">
            <PrimaryLink href={release.apkUrl} target="_blank" rel="noreferrer noopener">
              Get Vybora {release.version}
              <ArrowUpRight className="size-4" />
            </PrimaryLink>
            <GhostLink href={release.allReleasesUrl} target="_blank" rel="noreferrer noopener">
              All releases
            </GhostLink>
          </div>
        </div>

        <div className="space-y-4">
          <div className="card p-5">
            <h3 className="text-sm font-semibold text-text">Requirements</h3>
            <dl className="mt-3 grid gap-px overflow-hidden rounded-xl border border-line-soft bg-line-soft sm:grid-cols-2">
              {requirements.map((item) => (
                <div key={item.label} className="bg-ink-raised px-3.5 py-3">
                  <dt className="text-[11px] tracking-wide text-text-dim uppercase">{item.label}</dt>
                  <dd className="mt-1 text-sm text-text">{item.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 text-xs leading-relaxed text-text-dim">
              Two flavours exist: <span className="text-text-muted">FOSS</span> (default, no Google
              Play Services) and <span className="text-text-muted">GMS</span> (adds Google Cast).
              Public CI builds are debug-signed, which is fine for sideloading but means a new
              install may need an uninstall first.
            </p>
          </div>

          <div className="card p-5">
            <h3 className="text-sm font-semibold text-text">Integrations</h3>
            <ul className="mt-3 divide-y divide-line-soft">
              {integrations.map((item) => (
                <li key={item.name} className="flex items-center justify-between gap-3 py-2.5">
                  <div>
                    <p className="text-sm text-text">{item.name}</p>
                    <p className="text-xs text-text-dim">{item.detail}</p>
                  </div>
                  <span className="shrink-0 rounded-full border border-line px-2.5 py-0.5 text-[11px] text-text-muted">
                    {item.kind}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-4 lg:grid-cols-[1fr_0.85fr]">
        <div className="card overflow-hidden">
          <div className="border-b border-line-soft px-5 py-4">
            <h3 className="text-sm font-semibold text-text">Build from source</h3>
            <p className="mt-1 text-xs text-text-dim">
              JDK 21, Android SDK with compileSdk 37 and NDK 28.2.13676358. Output lands in{" "}
              <code className="font-mono">app/build/outputs/apk/</code>.
            </p>
          </div>
          <ul className="divide-y divide-line-soft">
            {buildCommands.map((item) => (
              <li key={item.label} className="flex flex-col gap-1 px-5 py-3 sm:flex-row sm:items-center sm:gap-4">
                <span className="w-56 shrink-0 text-xs text-text-dim">{item.label}</span>
                <code className="overflow-x-auto rounded-lg border border-line-soft bg-ink px-2.5 py-1.5 font-mono text-[12px] text-accent-bright">
                  {item.command}
                </code>
              </li>
            ))}
          </ul>
        </div>

        <div className="card p-5">
          <h3 className="text-sm font-semibold text-text">Prefer to read the code first?</h3>
          <p className="mt-2 text-sm leading-relaxed text-text-muted">
            Vybora is GPL-3.0. The whole app — 22 Gradle modules including the streaming client,
            lyrics providers and DSP — is in the open on GitHub.
          </p>
          <GhostLink
            href="https://github.com/kartikkamboj380-star/Vybora"
            target="_blank"
            rel="noreferrer noopener"
            className="mt-4 h-11 px-5 text-[13px]"
          >
            <GithubMark />
            kartikkamboj380-star/Vybora
          </GhostLink>
        </div>
      </div>
    </Section>
  );
}
