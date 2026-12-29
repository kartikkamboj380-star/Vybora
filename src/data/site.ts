/**
 * Single source of truth for the marketing site.
 *
 * Every fact here was checked against the repository in `vybora-android/`
 * (app/build.gradle.kts, the module list, the manifests and the release
 * artifacts). Nothing on this site is aspirational: if a number or a feature is
 * listed, it exists in the code. See README.md at the repo root for the same
 * facts in prose.
 */

export const repoUrl = "https://github.com/kartikkamboj380-star/Vybora";

export const release = {
  version: "1.4.4",
  tag: "v1.4.4-lite",
  published: "5 December 2026",
  size: "≈ 39.5 MiB",
  apkUrl: `${repoUrl}/releases/download/v1.4.4-lite/Vybora-release.apk`,
  checksumUrl: `${repoUrl}/releases/download/v1.4.4-lite/Vybora-release.apk.sha256`,
  pageUrl: `${repoUrl}/releases/latest`,
  allReleasesUrl: `${repoUrl}/releases`,
} as const;

export const requirements = [
  { label: "Android", value: "8.0 (API 26) or newer" },
  { label: "Targets", value: "Android 16 (API 36)" },
  { label: "Architectures", value: "arm64-v8a, armeabi-v7a, x86, x86_64" },
  { label: "License", value: "GPL-3.0, source included" },
] as const;

export const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#screenshots", label: "Screens" },
  { href: "#install", label: "Install" },
  { href: "#privacy", label: "Privacy" },
  { href: "#faq", label: "FAQ" },
] as const;

export type Feature = {
  title: string;
  body: string;
  icon: IconName;
  tag?: string;
};

export type IconName =
  | "wave"
  | "download"
  | "lyrics"
  | "library"
  | "equalizer"
  | "cast"
  | "together"
  | "stats"
  | "car"
  | "shield"
  | "video"
  | "cloud";

export const features: Feature[] = [
  {
    title: "Ad-free streaming",
    body: "Play from the YouTube Music catalogue without audio ads, banners or interstitials. No subscription, no unlocks, no upsell screens.",
    icon: "wave",
    tag: "Core",
  },
  {
    title: "Synced lyrics",
    body: "Word-by-word and line-synced lyrics with several providers wired in, plus an offset control when a track needs nudging.",
    icon: "lyrics",
  },
  {
    title: "Offline downloads",
    body: "Save songs, albums and playlists for offline listening with progress, cancellation, retry and resume after a restart.",
    icon: "download",
  },
  {
    title: "Your own library",
    body: "Browse your device: songs, albums, artists, folders and playlists all live next to streaming results in one library.",
    icon: "library",
  },
  {
    title: "Equalizer and DSP",
    body: "A multi-band EQ with presets and the bundled audio DSP modules, so the sound is yours and not whatever shipped by default.",
    icon: "equalizer",
  },
  {
    title: "Music video in the player",
    body: "Optional music video plays behind the artwork while audio keeps streaming, capped at 720p and muted by design.",
    icon: "video",
  },
  {
    title: "Listen Together",
    body: "Start a session, share an invite link and let a friend's queue, play state and seeks follow yours in real time.",
    icon: "together",
  },
  {
    title: "Cast and Android Auto",
    body: "Google Cast in the GMS build, plus Android Auto and Android Automotive support that stays out of the way when unused.",
    icon: "car",
  },
  {
    title: "Widgets",
    body: "Eleven home-screen widgets from slim controls to a full vinyl deck, all following the app theme.",
    icon: "cast",
    tag: "11 widgets",
  },
  {
    title: "Listening stats",
    body: "Play counts, top artists, listening history and a wrapped-style yearly summary computed on the device.",
    icon: "stats",
  },
  {
    title: "Self-hosted libraries",
    body: "Connect a Jellyfin or Navidrome server and stream your own collection through the same player and queue.",
    icon: "cloud",
  },
  {
    title: "Privacy first",
    body: "No advertising SDKs, no analytics SDKs, no third-party trackers. Sessions stay on the device, and backups exclude them.",
    icon: "shield",
    tag: "Verified",
  },
];

export const screensPending = [
  "Home / library",
  "Now playing",
  "Lyrics",
  "Search",
  "Equalizer",
  "Settings",
] as const;

export const integrations = [
  { name: "YouTube Music", detail: "Streaming catalogue and account sync", kind: "Built in" },
  { name: "Jellyfin", detail: "Self-hosted media server", kind: "Optional" },
  { name: "Navidrome", detail: "Self-hosted music server", kind: "Optional" },
  { name: "Last.fm", detail: "Scrobbling, needs your own API key", kind: "Optional" },
  { name: "Discord", detail: "Rich presence sharing", kind: "Optional" },
  { name: "Listen Together", detail: "Synced group listening over WebSocket", kind: "Optional" },
] as const;

export const downloadSteps = [
  {
    title: "Download the APK",
    body: "Take the latest signed APK from GitHub Releases. The file name, version and checksum are listed next to the download.",
  },
  {
    title: "Allow the install",
    body: "Android will ask you to allow installs from your browser or file manager the first time. That prompt is Android, not Vybora.",
  },
  {
    title: "Open and browse",
    body: "Vybora opens on Home with no account needed. Sign in only if you want your YouTube Music playlists and history to sync.",
  },
  {
    title: "Go offline when you like",
    body: "Download from the track or album menu. Downloads are stored on the device and playable without a connection.",
  },
] as const;

export const buildCommands = [
  { label: "Clone", command: `git clone ${repoUrl}` },
  { label: "Enter the Android project", command: "cd Vybora/vybora-android" },
  { label: "Universal, no Play Services", command: "./gradlew :app:assembleUniversalFossDebug" },
  { label: "Universal, with Cast", command: "./gradlew :app:assembleUniversalGmsDebug" },
] as const;

export const permissions = [
  {
    name: "Notifications",
    why: "Playback controls on the lock screen and in the notification shade.",
  },
  {
    name: "Read audio / storage",
    why: "Only used when you browse music stored on your own device.",
  },
  {
    name: "Microphone",
    why: "Only for the optional music recognition feature, and only while you start a recognition.",
  },
  {
    name: "Location (coarse)",
    why: "Optional weather-aware customisation of the home screen. It can be left denied and turned off.",
  },
  {
    name: "Bluetooth connect",
    why: "Reading the name of the headphones or speaker you are listening on.",
  },
] as const;

export const faqs = [
  {
    q: "Is Vybora on Google Play?",
    a: "No. Vybora is distributed as an APK through GitHub Releases only. There is no Play Store listing and no in-app OTA updater, so check the releases page for new versions.",
  },
  {
    q: "Is it really free and ad-free?",
    a: "Yes. The app contains no advertising SDKs and no paid tiers. It is open source under GPL-3.0, so you can read the code and build it yourself.",
  },
  {
    q: "Do I need an account?",
    a: "No. You can stream, search and play local files without signing in. Signing in is optional and only adds your own YouTube Music playlists, library and history.",
  },
  {
    q: "Why is the APK around 40 MB?",
    a: "The universal APK carries native libraries for four architectures together with the bundled decoder and DSP modules. If you build from source you can use a single-architecture flavour to shrink it.",
  },
  {
    q: "Which download should I pick: FOSS or GMS?",
    a: "FOSS is the default build and needs no Google Play Services. GMS is the same app plus Google Cast support. If you never cast, take FOSS.",
  },
  {
    q: "How do I update?",
    a: "Install the newer APK over the old one. Keep in mind that CI debug builds use a throwaway signing key: if the signature changes, Android asks you to uninstall first, which deletes app data.",
  },
  {
    q: "Where do the lyrics come from?",
    a: "Several lyrics providers are bundled and tried in order, and the app also reads lyrics embedded in your local files. Timing offsets can be adjusted per track.",
  },
] as const;

export const quickFacts = [
  { value: "0", label: "ads & trackers" },
  { value: "22", label: "Gradle modules" },
  { value: "26+", label: "min Android API" },
  { value: "GPL-3.0", label: "license" },
] as const;
