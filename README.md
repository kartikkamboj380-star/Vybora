# Vybora

**A free, ad-free, open-source Android music app.**

Vybora streams from the YouTube Music catalogue without audio ads, banners or upsells, and layers on
the things a music player actually needs: synced lyrics, offline downloads, your own local library, a
real equalizer, casting, Android Auto, and a player that stays responsive on a three-year-old
mid-range phone.

There is no subscription, no premium tier, no "unlock HD" prompt and no account requirement. The app
is licensed **GPL-3.0**, the whole source is in this repository, and every release is built by GitHub
Actions from it.

<p>
  <a href="https://github.com/kartikkamboj380-star/Vybora/releases/latest"><b>Download the latest APK</b></a>
  ·
  <a href="#build-from-source">Build from source</a>
  ·
  <a href="#privacy-and-security">Privacy notes</a>
  ·
  <a href="vybora-android/README.md">Android app documentation</a>
</p>

---

## Table of contents

- [What Vybora is](#what-vybora-is)
- [Ad-free, by construction](#ad-free-by-construction)
- [Screenshots](#screenshots)
- [Key features](#key-features)
- [Installation](#installation)
- [Quick start](#quick-start)
- [Permissions and why they exist](#permissions-and-why-they-exist)
- [Integrations](#integrations)
- [Build from source](#build-from-source)
- [Project structure](#project-structure)
- [Configuration and troubleshooting](#configuration-and-troubleshooting)
- [Privacy and security](#privacy-and-security)
- [Performance and device compatibility](#performance-and-device-compatibility)
- [Contributing](#contributing)
- [License and credits](#license-and-credits)
- [Support](#support)
- [Changelog and releases](#changelog-and-releases)

---

## What Vybora is

The repository holds two things:

| Path | What it is | Status |
| --- | --- | --- |
| [`vybora-android/`](vybora-android/) | The Android application — Kotlin, Jetpack Compose, Media3, 22 Gradle modules | **The product.** Actively built and released |
| `/` (repository root) | The Vybora website — Vite + React + Tailwind landing page | **Static marketing site.** Real, buildable, and honestly limited: no screenshots yet and no deployment configuration |

Vybora is an Android client for the YouTube Music catalogue. It uses the same public playback
endpoints a browser uses; it is not an official client and is not affiliated with YouTube or Google.

**Current version:** `1.4.4` (`versionCode` 165) · **minSdk** 26 (Android 8.0) · **targetSdk** 36 ·
**compileSdk** 37 · **applicationId** `com.vybora.music`

---

## Ad-free, by construction

Vybora's dependency graph contains **no advertising SDK, no analytics SDK and no crash-reporting
SaaS**. There is nothing to configure and no switch to flip: the ad-free experience is not a feature
gate, it is the absence of a monetisation layer.

Two things follow from that, stated plainly so nobody is surprised later:

- The app does not collect usage analytics, so there are no "improve the app" telemetry disclosure
  questions. It also means crash reports are local: use *Settings → About → Logs* if you need to
  attach diagnostics to an issue.
- Nothing is injected into the player. No banner slots, no sponsored rows, no promo pop-ups, no
  artificial wait timers, no region-gated "upgrade to continue".

---

## Screenshots

**TODO — real screenshots have not been captured yet.**

The repository does not contain app screenshots, and this README will not invent them. Screens are
photographed from a real build with a phone or an emulator:

```bash
# Open each screen in a release build, then:
adb exec-out screencap -p > screens/home.png
adb exec-out screencap -p > screens/now-playing.png
```

Until that lands, the website's screenshot section intentionally shows labelled `TODO` placeholders
instead of mockups. Anything that looks like a polished UI image but was not captured from the app
would be misleading, so it is left out.

---

## Key features

Every item below is implemented in `vybora-android/` today.

**Playback and library**

- Streaming playback with background playback, audio focus, headset/Bluetooth controls and
  Media3 media-session notification controls.
- Queue management: reorder, shuffle, repeat, play next, plus a persistent queue across restarts.
- Local media: songs, albums, artists, folders and local playlists alongside streaming results.
- Music video behind the player as an optional background, muted, capped at 720p.

**Lyrics and discovery**

- Synced lyrics with several bundled providers plus lyrics embedded in your own files, with a manual
  timing offset.
- Search, explore, charts, new releases, mood and genre browsing.
- On-device recommendations and a Vybora Brain taste profile that learns from what you play.

**Sound and device support**

- Multi-band equalizer with presets, plus the bundled `dsp-core` / `audio-dsp` modules.
- USB audio support and audio-device selection.
- Google Cast (GMS flavor only), Android Auto, Android Automotive and 11 home-screen widgets.

**Offline, stats and sharing**

- Downloads with progress, cancellation, retry, storage-error handling and resume after restart.
- Listening history, play counts, statistics and a wrapped-style yearly summary, all computed
  on-device.
- Listen Together: synced group listening over WebSocket, with invite links.
- Spotify playlist import.

**Housekeeping**

- Cache ceilings that actually bite: 256 MB of streamed audio (64 MB in Lite mode), 96 MB of artwork
  (32 MB in Lite mode), 10% of the heap for decoded bitmaps, and trimmed at startup.
- Crash handling with a dedicated crash process, plus graceful offline/empty/error states.

---

## Installation

Vybora is distributed as a signed APK through **GitHub Releases**. There is no Play Store listing and
no in-app OTA updater.

| Release | Tag | Published | APK |
| --- | --- | --- | --- |
| Latest | [`v1.4.4-lite`](https://github.com/kartikkamboj380-star/Vybora/releases/tag/v1.4.4-lite) | 2026-12-05 | [`Vybora-release.apk`](https://github.com/kartikkamboj380-star/Vybora/releases/download/v1.4.4-lite/Vybora-release.apk) (~39.5 MiB) |
| Previous | [`v1.4.4`](https://github.com/kartikkamboj380-star/Vybora/releases/tag/v1.4.4) | 2026-11-27 | [`Vybora-release.apk`](https://github.com/kartikkamboj380-star/Vybora/releases/download/v1.4.4/Vybora-release.apk) |

Each release attaches a `.sha256` file next to the APK:

```bash
sha256sum -c Vybora-release.apk.sha256
```

**Requirements**

- Android 8.0 (API 26) or newer. Targets Android 16 (API 36).
- One of `arm64-v8a`, `armeabi-v7a`, `x86`, `x86_64`. The published APK is universal and carries all
  four, which is why it is large; building a single-architecture flavor yourself makes it smaller.
- Roughly 200 MB of free storage for the app plus caches.

**Install steps**

1. Download the APK and its `.sha256` file.
2. Allow installs from your browser or file manager when Android asks.
3. Open the APK, install, launch Vybora.
4. To update later, install the newer APK over the old one.

> [!IMPORTANT]
> Builds produced by the public CI workflow are **debug-signed**. If a release is ever published with
> a different signing key, Android refuses the in-place update and asks for an uninstall, which
> deletes app data. The release job supports key material from repository secrets so that, once a
> persistent key is configured, published APKs share one signature. See
> [Release signing](#release-signing) for what that means in practice.

---

## Quick start

1. **First launch.** Vybora opens on Home. Nothing is required: no login, no setup wizard, no tour.
2. **Play something.** Tap any card or search for an artist. Playback starts immediately and keeps
   running in the background with lock-screen and notification controls.
3. **Optional sign-in.** *Settings → Account* connects your YouTube Music account so your own
   playlists, likes and history appear in the library. Without it, the app still streams, downloads
   and plays local files.
4. **Optional local music.** *Settings → Local media* asks for audio access and indexes files on the
   device, grouped into songs, albums, artists and folders.
5. **Optional offline.** Download from the ⋮ menu on any track, album or playlist.
6. **Make it yours.** *Settings → Appearance* (theme, fonts, pure black, dynamic color),
   *Settings → Audio* (equalizer, audio devices), *Settings → Storage* (cache ceilings, Lite mode).

---

## Permissions and why they exist

| Permission | Used for | Optional? |
| --- | --- | --- |
| `INTERNET`, `ACCESS_NETWORK_STATE` | Streaming, lyrics, artwork, offline download | Required |
| `POST_NOTIFICATIONS`, `FOREGROUND_SERVICE*`, `WAKE_LOCK` | Playback notification and background audio | Required for playback |
| `READ_MEDIA_AUDIO` / `READ_EXTERNAL_STORAGE` | Indexing music already on the device | Optional — only when you browse local files |
| `RECORD_AUDIO` | Music recognition | Optional — requested when you start a recognition |
| `ACCESS_COARSE_LOCATION` / `ACCESS_FINE_LOCATION` | Optional weather-aware home customisation (`gms` flavor only) | Optional |
| `BLUETOOTH_CONNECT` | Showing the name of the connected headphones/speaker | Optional |
| `RECEIVE_BOOT_COMPLETED` | Restoring scheduled work after a reboot | Required for background features |
| `REQUEST_INSTALL_PACKAGES`, `WRITE_SETTINGS` | Removed: no code path in the app needs them | — |

Denying an optional permission degrades one feature; it does not break playback.

---

## Integrations

| Integration | Status | Setup |
| --- | --- | --- |
| **YouTube Music account** | Built in | *Settings → Account → Sign in*. Grants your playlists, channel, library and history |
| **Jellyfin** | Built in | *Settings → Integrations → Jellyfin*: server URL, user, password or API key |
| **Navidrome / Subsonic** | Built in | *Settings → Integrations → Navidrome*: server URL and credentials |
| **Listen Together** | Built in | Start a session and share the invite link; a server is selected automatically and custom servers can be added |
| **Last.fm scrobbling** | Built in, needs keys | Provide `LASTFM_API_KEY` / `LASTFM_SECRET` at build time (see [Build from source](#build-from-source)) |
| **Discord rich presence** | Built in | *Settings → Integrations → Discord* → OAuth sign-in |
| **Google Cast** | `gms` flavor only | Cast button in the player; requires Google Play Services |
| **Spotify import** | Built in | Import playlists from an exported Spotify library |

Credentials for Last.fm, GitHub OAuth and Flow Neuro are **never committed**. They are read from
`local.properties` or the environment at build time:

```properties
# vybora-android/local.properties
LASTFM_API_KEY=...
LASTFM_SECRET=...
GH_CLIENT_ID=...
GH_CLIENT_SECRET=...
```

---

## Build from source

**Prerequisites**

- JDK 21 (the build uses a Java 21 toolchain)
- Android SDK with `platforms;android-37.0`, `build-tools;36.0.0`, `ndk;28.2.13676358`,
  `cmake;3.22.1`
- ~10 GB of disk for the Gradle cache and native builds

**Commands**

```bash
git clone https://github.com/kartikkamboj380-star/Vybora.git
cd Vybora/vybora-android

# point Gradle at your SDK
cp local.properties.template local.properties   # then edit sdk.dir=...

# no Google Play Services (default flavor)
./gradlew :app:assembleUniversalFossDebug

# with Google Cast support
./gradlew :app:assembleUniversalGmsDebug
```

APKs land under `vybora-android/app/build/outputs/apk/<flavor>/<buildType>/`.

**Variants**

| Dimension | Values |
| --- | --- |
| `variant` | `foss` (default, no Play Services), `gms` (adds Cast + Play Services location) |
| `abi` | `universal`, `arm64`, `armeabi`, `x86`, `x86_64` |
| Build type | `debug` (applicationId suffix `.debug`), `release` (minified, shrunk resources) |

So `:app:assembleArm64GmsRelease` is a valid task, and so is `:app:assembleUniversalFossRelease`.

**Other useful commands**

```bash
./gradlew :app:testUniversalFossDebugUnitTest   # JVM unit tests
./gradlew :app:lintUniversalFossDebug           # Android Lint with app/lint.xml
./gradlew spotlessCheck                         # formatting, if configured locally

# CI-only repository checks (no Android SDK needed)
python3 -B scripts/check_android_resources.py
python3 -B -m unittest discover -s scripts/tests
```

### Release signing

Release builds read key material from the environment and from a keystore that is **not** in the
repository:

```bash
export STORE_PASSWORD=...
export KEY_ALIAS=...
export KEY_PASSWORD=...
# keystore.jks at vybora-android/keystore.jks (or app/keystore/release.keystore)
./gradlew :app:assembleUniversalGmsRelease
```

`*.keystore`, `keystore.jks` and `local.properties` are git-ignored. The CI release job accepts the
same material through repository secrets (`VYBORA_KEYSTORE_BASE64`, `VYBORA_KEYSTORE_PASSWORD`,
`VYBORA_KEY_ALIAS`, `VYBORA_KEY_PASSWORD`) and falls back to the debug build when they are absent —
which is why the published CI artifact is documented as debug-signed rather than silently assumed
production-signed.

---

## Project structure

```
Vybora/
├── index.html, src/, vite.config.ts   # website (Vite + React + Tailwind)
├── .github/workflows/main.yml         # Android CI: build APK, optionally publish a release
└── vybora-android/
    ├── app/                           # application module: UI, services, DI, resources
    ├── core/                          # database, preferences, shared utils
    ├── innertube/                     # YouTube Music client and models
    ├── playback/                      # Media3 playback service and queue
    ├── domain/                        # domain models and repositories
    ├── lyrics/, betterlyrics/,        # lyrics providers
    │   lrclib/, simpmusic/,
    │   youlyplus/, kugou/, paxsenixlyrics/
    ├── metadata/, unison/,            # metadata enrichment and matching
    ├── audio-dsp/, dsp-core/,         # audio processing
    ├── usbaudio/                      # USB audio routing
    ├── canvas/, echomusiccanvas/,     # animated artwork canvases
    │   applecanvas/, artistvideo/
    ├── shazamkit/                     # audio fingerprinting
    └── scripts/                       # repository checks (Python) + their tests
```

Inside `app/src/main/kotlin/com/music/echo/` the interesting packages are `ui/screens` (all screens),
`ui/player` (Now Playing), `ui/component` (the shared design system), `ui/theme` (color and
typography), `playback` (service, cache governor, downloads), and `utils`.

---

## Configuration and troubleshooting

| Symptom | Cause and fix |
| --- | --- |
| Build fails with `SDK location not found` | `vybora-android/local.properties` is missing or `sdk.dir` is wrong |
| Build fails on NDK/CMake | Install exactly `ndk;28.2.13676358` and `cmake;3.22.1`; the version is pinned in `app/build.gradle.kts` |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` when updating | The APK was signed with a different key: uninstall the old build first (this deletes app data) |
| A track fails with 403 / "source unavailable" | Usually a stale player config; open *Settings → Playback* and refresh the player client, or restart the app |
| Lyrics never appear for one track | That track has no lyrics in any enabled provider; check *Settings → Lyrics* provider order and the offset control |
| Downloads stall at 0% | Check free storage and that the device is not on a metered policy that blocks the service |
| Cast button missing | You are on the `foss` flavor, which has no Play Services; build/install `gms` |
| Local songs missing | Audio permission denied, or the folder is excluded (`.nomedia`); re-scan in *Settings → Local media* |
| App feels heavy on a low-RAM device | Enable *Settings → Storage → Lite mode*, which clamps caches to 64 MB audio / 32 MB artwork and trims on every start |

---

## Privacy and security

Vybora has no advertising SDK, no analytics SDK and no third-party crash reporter, so there is no
telemetry pipeline to describe. What is stored, and where:

- **Sessions.** The YouTube session cookie, the Discord access/refresh tokens and self-hosted server
  credentials live in the app's private DataStore / SharedPreferences files. The backup rules in
  `app/src/main/res/xml/backup_rules.xml` and `data_extraction_rules.xml` **exclude** them from
  Android cloud backup and device-to-device transfer, so a session cannot be restored onto another
  device from a backup.
- **Network.** Public endpoints use HTTPS/WSS. Plain HTTP remains permitted at the platform level
  because self-hosted Jellyfin/Navidrome and local Listen Together servers frequently run on a LAN
  without TLS, and Android's network security config cannot scope cleartext to private IP ranges. That
  trade-off is deliberate and documented here rather than hidden.
- **On-device data.** Playlists, history, play counts, downloads, the taste profile and statistics are
  local database and file entries. Nothing is uploaded.
- **Logs.** Logging is debug-only (`Timber.DebugTree` is planted only in debug builds) and is not a
  channel for tokens or cookies.

**Known gaps**, listed because pretending otherwise would be worse:

- Session tokens are stored in the app's private storage but are **not** individually
  Keystore-encrypted yet. Android's app sandbox protects them at rest; a Keystore-backed layer with
  migration is the next hardening step.
- The published CI APK is debug-signed unless release secrets are configured (see
  [Release signing](#release-signing)).

---

## Performance and device compatibility

Verified facts from the code, not benchmark claims:

- **minSdk 26** — Android 8.0 and newer; the CI APK is a universal build with four ABIs.
- **Cache ceilings** (enforced in `CacheGovernor`): 256 MB streamed audio, 96 MB artwork on disk, 10%
  of the heap for decoded bitmaps; Lite mode clamps to 64 MB / 32 MB. All three are trimmed at
  startup, and `onTrimMemory` clears decoded bitmaps under memory pressure.
- **Install size**: the universal release APK is ~39.5 MiB. A single-ABI build is smaller.
- **No `largeHeap`**: `android:largeHeap="false"` is set deliberately so the app is a good citizen on
  2–3 GB RAM devices.

What has **not** been done, so it is not claimed: no frame-timing traces, macrobenchmarks or startup
profiling are checked in, and no numbers are published here. Performance work so far is code-level
(the ceilings above, main-thread discipline in Compose, Coil memory limits) rather than
measurement-backed optimisation.

---

## Contributing

1. Read [`vybora-android/CONTRIBUTING.md`](vybora-android/CONTRIBUTING.md) and
   [`vybora-android/DESIGN.md`](vybora-android/DESIGN.md) — the latter is the design system every UI
   change must follow.
2. Fork, branch, and keep changes focused.
3. Before opening a PR: `python3 -B scripts/check_android_resources.py`,
   `python3 -B -m unittest discover -s scripts/tests`, and the Gradle unit tests for the module you
   touched.
4. Describe what you changed and what you actually verified. "Untested" is an acceptable word; a
   claimed fix that was never run is not.

Bug reports are most useful with: device model, Android version, Vybora version, steps, and a log
from *Settings → About → Logs*.

---

## License and credits

Vybora is licensed under the **GNU General Public License v3.0** — see
[`vybora-android/LICENSE`](vybora-android/LICENSE). If you distribute a modified build, you must make
the source available under the same license.

Vybora stands on earlier open-source work, and this attribution is a license obligation as well as a
thank-you:

- **[Echo Music](https://github.com/EchoMusicApp/Echo-Music)** — the base Android application Vybora is
  built on (GPL-3.0). Without it this app would not exist.
- **[Metrolist](https://github.com/MetrolistGroup/Metrolist)** and
  **[Vivi Music](https://github.com/vivizzz007/vivi-music)** — architectural and design inspiration.
- **[SimpMusic](https://github.com/maxrave-dev/SimpMusic)** — lyrics implementation reference.
- **The bundled typefaces** — Google Sans Flex, Outfit, Plus Jakarta Sans and BBH Bartle, used under
  their SIL Open Font Licenses; the license texts ship inside the APK under `assets/licenses/fonts/`.

The full "Special Thanks" table lives in [`vybora-android/README.md`](vybora-android/README.md).

Vybora is not affiliated with, endorsed by, or supported by YouTube, Google, Discord, Last.fm,
Jellyfin, Navidrome or Spotify. All trademarks belong to their respective owners.

---

## Support

- **Issues and feature requests:** [GitHub Issues](https://github.com/kartikkamboj380-star/Vybora/issues)
- **Security reports:** see [`vybora-android/SECURITY.md`](vybora-android/SECURITY.md) — please do not
  open a public issue for a vulnerability.
- **Questions:** open an issue with the `question` label — Discussions is not enabled on this
  repository.

---

## Changelog and releases

- All releases: <https://github.com/kartikkamboj380-star/Vybora/releases>
- Latest: <https://github.com/kartikkamboj380-star/Vybora/releases/latest>
- Release notes are generated from [`vybora-android/upcomingupdate.json`](vybora-android/upcomingupdate.json)
  by the CI release job, so the notes and the shipped build come from the same source tree.

| Version | Date | Notes |
| --- | --- | --- |
| `1.4.4-lite` | 2026-12-05 | Lighter caches, Lite mode, music video behind the player |
| `1.4.4` | 2026-11-27 | Baseline release in this repository |
