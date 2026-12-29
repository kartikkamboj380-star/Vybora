<div align="center">
  <img src="assets/vybora-banner.svg" alt="Vybora" width="720" />

  <p><b>The Android app: ad-free streaming, synced lyrics, offline playback and a player that stays smooth on mid-range hardware.</b></p>
</div>

---

## Overview

This directory contains the complete Vybora Android application — the product this repository
exists for. It is a Kotlin/Jetpack Compose app built on Media3, split into 22 Gradle modules so that
streaming, lyrics, audio processing and UI can evolve independently.

- **Package / applicationId:** `com.vybora.music` (namespace `echo.music.iad1tya` is kept for migration
  stability and is not user-visible)
- **Version:** 1.4.5 (`versionCode` 166)
- **minSdk 26** (Android 8.0), **targetSdk 36**, **compileSdk 37**
- **License:** GPL-3.0 — see [LICENSE](LICENSE)
- **Distribution:** signed APKs on [GitHub Releases](https://github.com/kartikkamboj380-star/Vybora/releases);
  install instructions, permissions and privacy notes live in the
  [root README](../README.md).

There is no advertising SDK, no analytics SDK and no subscription tier in this app. That is a
property of the dependency graph, not a promise.

---

## Screens

**No device screenshots are checked in yet.** The root [README](../README.md) shows clearly-labelled
**concept artwork** (Home, Now Playing, Library, Playlist) instead of inventing screenshots that were
never captured; each frame carries a visible CONCEPT ARTWORK badge. Capture real screens from a
release build when you have a device or emulator:

```bash
adb exec-out screencap -p > screens/home.png
adb exec-out screencap -p > screens/now-playing.png
adb exec-out screencap -p > screens/lyrics.png
```

---

## Features

Everything listed here is implemented in this module tree.

**Playback**

- Streaming playback with background audio, audio focus, headset/Bluetooth controls and Media3
  media-session controls in the notification and on the lock screen.
- Queue management with reorder, shuffle, repeat, play-next and persistence across restarts.
- Downloads with progress, cancellation, retry, storage-error handling and resume after restart.
- Optional music video behind the player: muted, capped at 720p, synced back into line when it drifts.
- Crossfade, data-saver mode, pause-on-mute, resume-on-Bluetooth, set-as-ringtone.
- USB audio output and audio-device routing (`usbaudio`).

**Library and discovery**

- Local media scanning (songs, albums, artists, folders, playlists) alongside streaming results.
- Explore, charts, new releases, moods and genres, podcasts, and on-device recommendations.
- Import of Spotify playlists.
- Listening history, statistics and a wrapped-style yearly summary computed on-device.

**Lyrics**

- Several bundled providers (`betterlyrics`, `lrclib`, `kugou`, `paxsenixlyrics`, `simpmusic`,
  `youlyplus`) plus lyrics embedded in local files, with provider ordering, an offset control and
  multiple lyric animations.

**Sound**

- Multi-band equalizer with presets (`ui/screens/equalizer`, `dsp-core`, `audio-dsp`).
- Optional third-party **extension servers** for higher-bitrate or lossless streams. These are
  separate projects, not part of this repository; add one in *Settings → Extensions*.

**Devices**

- Google Cast (`gms` flavor only), Android Auto and Android Automotive, 11 home-screen widgets,
  quick-settings music recognition tile.

**Integrations**

- Jellyfin and Navidrome/Subsonic servers, Last.fm scrobbling (needs your own API keys), Discord Rich
  Presence, Listen Together group sessions, Odesli/Song.link sharing.

---

## Building

Prerequisites: JDK 21, Android SDK with `platforms;android-37.0`, `build-tools;36.0.0`,
`ndk;28.2.13676358`, `cmake;3.22.1`.

```bash
cd vybora-android
cp local.properties.template local.properties   # set sdk.dir=...
./gradlew :app:assembleUniversalFossDebug        # default flavor, no Play Services
./gradlew :app:assembleUniversalGmsDebug         # with Google Cast
```

Outputs: `app/build/outputs/apk/<flavor>/<buildType>/`.

| Dimension | Values |
| --- | --- |
| `variant` | `foss` (default), `gms` |
| `abi` | `universal`, `arm64`, `armeabi`, `x86`, `x86_64` |
| type | `debug` (suffix `.debug`), `release` (minified + shrunk) |

Optional credentials are read from `local.properties` or the environment and are never committed:
`LASTFM_API_KEY`, `LASTFM_SECRET`, `GH_CLIENT_ID`, `GH_CLIENT_SECRET`. Release signing reads
`STORE_PASSWORD`, `KEY_ALIAS`, `KEY_PASSWORD` plus a keystore outside the repository. Details and
troubleshooting: [SETUP.md](SETUP.md) and the [root README](../README.md#build-from-source).

### Checks

```bash
./gradlew :app:testUniversalFossDebugUnitTest    # 24 JVM unit-test files in app/src/test
./gradlew :app:lintUniversalFossDebug            # Android Lint, config in app/lint.xml
./gradlew spotlessCheck                          # formatting

# repository-level checks that need no Android SDK
python3 -B scripts/check_android_resources.py
python3 -B -m unittest discover -s scripts/tests
```

---

## Architecture

```
app/                  UI (Compose), services, DI (Hilt), resources, manifest
core/                 Room database, DataStore preferences, shared utilities
domain/               domain models and repository interfaces
innertube/            YouTube / YouTube Music client and models
playback/             Media3 service, queue, cache governor, downloads
lyrics/ + providers   lyrics fetching and animation (betterlyrics, lrclib, kugou, ...)
metadata/, unison/    metadata matching and enrichment
audio-dsp/, dsp-core/ audio processing and equalizer
usbaudio/             USB audio routing
canvas/, artistvideo/, applecanvas/, echomusiccanvas/, shazamkit/
scripts/              Python repository checks and their unit tests
```

Inside `app/src/main/kotlin/com/music/echo/`:

| Package | Contains |
| --- | --- |
| `ui/screens` | every screen, grouped by feature (library, search, settings, equalizer, wrapped…) |
| `ui/player` | Now Playing, player components, thumbnails |
| `ui/component` | the shared design system (see [DESIGN.md](DESIGN.md)) |
| `ui/theme` | color scheme generation, typography, slider colors |
| `playback` | service, cache governance, download services, session callbacks |
| `utils` | preferences, cache governor, crash handler, integrations helpers |

**Cache ceilings** are decided in one place, `utils/CacheGovernor.kt`: 256 MB streamed audio and
96 MB artwork by default, 64 MB / 32 MB in Lite mode, 10% of the heap for decoded bitmaps, all
trimmed at startup and under memory pressure.

---

## Design system

[DESIGN.md](DESIGN.md) is the contract for any UI change: dynamic color from `materialKolor` with the
`#927BFF` seed, translucent surfaces, the liquid-glass modifier for bars and player surfaces, the
typography scale, and spacing/touch-target rules. New screens must reuse `ui/component` primitives
rather than introducing one-off styling.

---

## Troubleshooting

| Symptom | Fix |
| --- | --- |
| `SDK location not found` | Missing/incorrect `sdk.dir` in `local.properties` |
| NDK or CMake error | Install exactly `ndk;28.2.13676358` and `cmake;3.22.1` |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Different signing key: uninstall the old build (deletes app data) |
| Cast button missing | You are on the `foss` flavor; use `gms` |
| Heavy performance on low-RAM phones | *Settings → Storage → Lite mode* clamps both caches and trims at startup |

More: [root README troubleshooting](../README.md#configuration-and-troubleshooting).

---

## Special Thanks

Vybora is built on the work of these projects, and this attribution is a license obligation as much
as a thank-you.

| Project | Description |
| :--- | :--- |
| **[Echo Music](https://github.com/EchoMusicApp/Echo-Music)** | Base Android application; missing bundled UI images, legacy launcher foregrounds, and BBH Bartle/Outfit/Plus Jakarta Sans fonts restored from upstream commit `ee10c5c8c924c676429b9e04d282c5adef7db410` (see `third_party/restored-assets.json`). |
| **[Metrolist](https://github.com/MetrolistGroup/Metrolist)** & **[Vivi Music](https://github.com/vivizzz007/vivi-music)** | Foundational inspiration and architecture reference |
| **[ArchiveTune](https://github.com/koiverse/ArchiveTune)** | Material You UI inspiration |
| **[Better Lyrics](https://better-lyrics.boidu.dev/)** | Lyrics enhancement and synchronization |
| **[SimpMusic](https://github.com/maxrave-dev/SimpMusic)** | Lyrics implementation reference |
| **[Music Recognizer](https://github.com/aleksey-saenko/MusicRecognizer)** | Audio recognition |
| **[BravePipe](https://github.com/bravepipeproject/BravePipe)** | Decryption handling and backup playback engine |
| **[Google Fonts](https://github.com/google/fonts)** | Official SIL OFL Google Sans Flex font used instead of the restricted upstream font binary; font licenses and trademark notice are packaged in the APK |

Upstream contributors to the base application are credited in the Echo Music project.

---

## Legal disclaimer

1. **Free, open source, non-commercial.** Vybora is FOSS, published for personal and educational use.
   It is not sold, has no advertisements, no premium features and no subscriptions.
2. **A client, not a host.** The app parses publicly available YouTube / YouTube Music endpoints and
   renders them in a custom UI, in the same way a browser with an ad-blocking extension would. The
   ad-free experience is achieved this way, not by circumventing payments.
3. **Support creators.** If you can, subscribe to [YouTube Premium](https://www.youtube.com/premium) —
   it is the direct way to support the artists you listen to.
4. **No copyrighted media is stored by this project.** All content is served by YouTube's own
   infrastructure and remains the property of its rights holders.
5. **No warranty.** The software is provided "AS IS". Users are responsible for complying with the
   laws of their own jurisdiction and the terms of service of the platforms they access.

Vybora is not affiliated with, endorsed by or supported by YouTube, Google, Discord, Last.fm, Jellyfin,
Navidrome or Spotify.

---

<div align="center">
  <p>Licensed under <a href="LICENSE">GPL-3.0</a></p>
</div>
