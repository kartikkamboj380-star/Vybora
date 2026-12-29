import { BrandMark, GithubMark } from "@/components/Icons";
import { repoUrl, release } from "@/data/site";

export function SiteFooter() {
  return (
    <footer className="border-t border-line-soft bg-ink-raised/60">
      <div className="shell grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2">
          <a href="#top" className="flex items-center gap-2.5">
            <BrandMark className="size-8" />
            <span className="text-[15px] font-semibold text-text">Vybora</span>
          </a>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-text-muted">
            An ad-free, open-source Android music app. Built on the work of earlier open projects
            and kept free for everyone.
          </p>
          <p className="mt-4 text-xs text-text-dim">Current release: {release.tag}</p>
        </div>

        <nav aria-label="Project" className="text-sm">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-text-dim uppercase">Project</h3>
          <ul className="mt-3 space-y-2 text-text-muted">
            <li>
              <a className="hover:text-text" href={repoUrl} target="_blank" rel="noreferrer noopener">
                Source code
              </a>
            </li>
            <li>
              <a className="hover:text-text" href={release.allReleasesUrl} target="_blank" rel="noreferrer noopener">
                Releases
              </a>
            </li>
            <li>
              <a
                className="hover:text-text"
                href={`${repoUrl}/issues`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Report an issue
              </a>
            </li>
            <li>
              <a
                className="hover:text-text"
                href={`${repoUrl}/blob/main/vybora-android/CONTRIBUTING.md`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Contributing
              </a>
            </li>
          </ul>
        </nav>

        <nav aria-label="Legal" className="text-sm">
          <h3 className="text-xs font-semibold tracking-[0.14em] text-text-dim uppercase">Legal</h3>
          <ul className="mt-3 space-y-2 text-text-muted">
            <li>
              <a
                className="hover:text-text"
                href={`${repoUrl}/blob/main/vybora-android/LICENSE`}
                target="_blank"
                rel="noreferrer noopener"
              >
                GPL-3.0 license
              </a>
            </li>
            <li>
              <a
                className="hover:text-text"
                href={`${repoUrl}/blob/main/vybora-android/PRIVACY_POLICY.md`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Privacy policy
              </a>
            </li>
            <li>
              <a
                className="hover:text-text"
                href={`${repoUrl}/blob/main/README.md`}
                target="_blank"
                rel="noreferrer noopener"
              >
                Documentation
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-line-soft">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-text-dim sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Vybora contributors. Licensed under GPL-3.0. Based on the
            open-source Echo Music app.
          </p>
          <p className="flex items-center gap-2">
            <span className="size-1.5 rounded-full bg-mint" aria-hidden />
            Not affiliated with YouTube or Google.
            <a
              href={repoUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="ml-1 inline-flex items-center gap-1 hover:text-text-muted"
              aria-label="Vybora on GitHub"
            >
              <GithubMark className="size-3.5" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
