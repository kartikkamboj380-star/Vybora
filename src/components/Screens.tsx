import { Section, SectionHeading } from "@/components/ui";

import mockupHome from "../../assets/mockup-home.png";
import mockupLibrary from "../../assets/mockup-library.png";
import mockupNowPlaying from "../../assets/mockup-nowplaying.png";
import mockupPlaylist from "../../assets/mockup-playlist.png";

const screens = [
  { src: mockupHome, label: "Home", caption: "Greetings, rows and a mini player" },
  { src: mockupNowPlaying, label: "Now Playing", caption: "Artwork, controls and progress" },
  { src: mockupLibrary, label: "Library", caption: "Your albums, artists and mixes" },
  { src: mockupPlaylist, label: "Playlist", caption: "Tracks, covers and queue" },
] as const;

export function Screens() {
  return (
    <Section id="screens">
      <SectionHeading
        eyebrow="Screens"
        title="A look at the player"
        body="These are clearly-labelled concept artworks, not device captures. Real screenshots need a physical build or emulator; until they are captured, Vybora shows concept mockups instead of inventing screenshots that never existed."
      />

      <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
        {screens.map((screen) => (
          <figure key={screen.label} className="overflow-hidden rounded-2xl border border-line-soft bg-surface/40">
            <img
              src={screen.src}
              alt={`${screen.label} concept artwork for Vybora`}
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
        Capturing real screens is a two-command job on any connected device:{" "}
        <code className="rounded-md border border-line-soft bg-surface px-1.5 py-0.5 font-mono text-[12px] text-text-muted">
          adb exec-out screencap -p &gt; home.png
        </code>{" "}
        after opening each screen of a release build. The four frames above are concept
        artwork and are labelled as such on the image itself.
      </p>
    </Section>
  );
}
