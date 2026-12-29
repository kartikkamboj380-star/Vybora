import { ArrowUpRight, GithubMark } from "@/components/Icons";
import { GhostLink, Pill, PrimaryLink } from "@/components/ui";
import { quickFacts, release, repoUrl, requirements } from "@/data/site";

const bars = [0.4, 0.72, 0.55, 0.95, 0.62, 0.85, 0.35, 0.68, 0.5];

export function Hero() {
  return (
    <div id="top" className="relative overflow-hidden">
      <div className="shell relative pt-14 pb-16 sm:pt-20 sm:pb-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.06fr_0.94fr] lg:gap-16">
          <div className="animate-rise">
            <Pill tone="accent">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden />
              Free · Ad-free · GPL-3.0
            </Pill>

            <h1 className="mt-5 text-balance text-4xl font-semibold leading-[1.05] tracking-[-0.03em] text-text sm:text-5xl lg:text-[3.4rem]">
              Music without the
              <span className="bg-gradient-to-r from-accent-bright to-accent-deep bg-clip-text text-transparent">
                {" "}
                interruptions
              </span>
              .
            </h1>

            <p className="mt-5 max-w-xl text-pretty text-[17px] leading-relaxed text-text-muted">
              Vybora is an Android music app that streams from the YouTube Music catalogue with no
              audio ads, no banners and no upsells — and adds synced lyrics, offline downloads and
              your own local library on top.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <PrimaryLink href={release.apkUrl} target="_blank" rel="noreferrer noopener">
                Download APK
                <span className="font-mono text-[11px] font-medium text-ink/70">
                  v{release.version}
                </span>
                <ArrowUpRight className="size-4" />
              </PrimaryLink>
              <GhostLink href={repoUrl} target="_blank" rel="noreferrer noopener">
                <GithubMark />
                Read the source
              </GhostLink>
            </div>

            <p className="mt-4 text-xs text-text-dim">
              {release.size} · published {release.published} ·{" "}
              <a
                href={release.checksumUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="underline decoration-line underline-offset-4 hover:text-text-muted"
              >
                SHA-256
              </a>{" "}
              · not on Google Play
            </p>
          </div>

          <div className="animate-rise [animation-delay:120ms]">
            <div className="relative">
              <div
                className="absolute -inset-6 -z-10 rounded-[2.5rem] bg-accent/10 blur-2xl"
                aria-hidden
              />
              <div className="card overflow-hidden p-1">
                <div className="rounded-[1.4rem] bg-ink-raised/90 p-5 sm:p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="font-mono text-[10px] tracking-[0.22em] text-text-dim uppercase">
                        Latest build
                      </p>
                      <p className="mt-1.5 text-xl font-semibold tracking-[-0.01em]">
                        Vybora {release.version}
                      </p>
                    </div>
                    <Pill tone="mint">Stable</Pill>
                  </div>

                  <div className="mt-5 flex h-16 items-end gap-1.5" aria-hidden>
                    {bars.map((height, index) => (
                      <span
                        key={index}
                        className="animate-bar w-full origin-bottom rounded-full bg-gradient-to-t from-accent-deep/40 to-accent"
                        style={{
                          height: `${height * 100}%`,
                          animationDelay: `${index * 110}ms`,
                        }}
                      />
                    ))}
                  </div>

                  <dl className="mt-5 grid gap-px overflow-hidden rounded-xl border border-line-soft bg-line-soft sm:grid-cols-2">
                    {requirements.map((item) => (
                      <div key={item.label} className="bg-surface px-3.5 py-3">
                        <dt className="text-[11px] font-medium tracking-wide text-text-dim uppercase">
                          {item.label}
                        </dt>
                        <dd className="mt-1 text-sm text-text">{item.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <a
                    href={release.pageUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="mt-4 flex items-center justify-between gap-2 rounded-xl border border-line-soft bg-surface/60 px-3.5 py-2.5 text-sm text-text-muted transition hover:border-accent/40 hover:text-text"
                  >
                    All releases and checksums
                    <ArrowUpRight className="size-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line-soft bg-line-soft sm:grid-cols-4">
          {quickFacts.map((fact) => (
            <div key={fact.label} className="bg-ink-raised/70 px-4 py-5">
              <dt className="sr-only">{fact.label}</dt>
              <dd>
                <span className="block text-2xl font-semibold tracking-[-0.02em] text-text">
                  {fact.value}
                </span>
                <span className="mt-1 block text-xs text-text-dim">{fact.label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}
