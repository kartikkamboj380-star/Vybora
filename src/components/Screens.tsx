import { Section, SectionHeading } from "@/components/ui";

import screenHome from "../../assets/screen-home.png";
import screenLibrary from "../../assets/screen-library.png";
import screenNowPlaying from "../../assets/screen-nowplaying.png";
import screenPlaylist from "../../assets/screen-playlist.png";

const screens = [
  { src: screenHome, label: "Home", caption: "Captured on a real device" },
  { src: screenNowPlaying, label: "Now Playing", caption: "Captured on a real device" },
  { src: screenLibrary, label: "Library", caption: "Captured on a real device" },
  { src: screenPlaylist, label: "Playlist", caption: "Captured on a real device" },
] as const;

export function Screens() {
  return (
    <Section id="screens">
      <SectionHeading
        eyebrow="Screens"
        title="Real captures, on a real device"
        body="These are genuine screenshots captured from Vybora running on a phone — not concept art or mockups. Each frame carries a REAL DEVICE CAPTURE badge, so what you see is exactly what the app looks like."
      />

      <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {screens.map((screen) => (
          <figure key={screen.label} className="overflow-hidden rounded-2xl border border-line-soft bg-surface/40">
            <img
              src={screen.src}
              alt={`${screen.label} — real device capture of Vybora`}
              loading="lazy"
              className="block w-full select-none"
            />
            <figcaption className="px-4 py-3">
              <p className="text-sm font-semibold text-text">{screen.label}</p>
              <p className="mt-0.5 text-xs text-text-dim">{screen.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      <p className="mt-6 max-w-3xl text-sm leading-relaxed text-text-dim">
        Capturing your own screens is a two-command job on any connected device:{" "}
        <code className="rounded-md border border-line-soft bg-surface px-1.5 py-0.5 font-mono text-[12px] text-text-muted">
          adb exec-out screencap -p &gt; home.png
        </code>{" "}
        after opening each screen of a release build.
      </p>
    </Section>
  );
}
