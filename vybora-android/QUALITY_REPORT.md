# Vybora quality pass — what changed, what is verified, what is left

This report covers the polish, hardening and documentation work done on branch
`arena/7ccffcdf-vybora` on top of `d4e8cf9`. It is deliberately conservative: every claim below is
either backed by a green GitHub Actions run (the only place the project can be compiled — no
JDK/Android SDK exists in the authoring sandbox) or marked **not verified**.

## 1. Verification method

There is no local Android toolchain available, so "it builds" always means: pushed to the branch and
the `Build Vybora APK` workflow completed with `conclusion=success`. For this branch that means the
arm64 default flavor, i.e. `:app:assembleArm64GmsDebug` (or `…GmsRelease` when keystore secrets are
configured), which pulls in Kotlin compilation for every module, AAPT resource packaging
(`:app:packageArm64GmsDebugResources`), `apksigner verify` on the produced APK, `:app:testArm64GmsDebugUnitTest`
and, for debug builds, a dex check that the APK really contains the current music-video and cache
classes. The job is still titled "Build universal GMS APK"; the flavor actually built is the `abi`
input, which defaults to `arm64` for checks and stays `universal` on `main` and for releases.

Two local gates run in seconds and are the first line of defence:

```bash
cd vybora-android
python3 -B scripts/check_android_resources.py      # missing + duplicate resource references
python3 -B -m unittest discover -s scripts/tests   # 38 tests: resources, privacy, CI helper, branding
```

`check_android_resources.py` now also fails on duplicate `<string>`/resource names inside one
`values-*` configuration. That check exists because this branch actually hit
`AAPT: error: Duplicate resources` for `string/mute` and `string/unmute` — they already lived in
`values/echo_strings.xml` and had been re-added to `values/strings.xml`. The duplicates were removed
and the gate now catches the class of mistake before a 10-minute CI cycle is spent on it.

## 2. Builds (all green)

| Run | Commit | Result |
| --- | --- | --- |
| 52445196265 | `92eaec1` | success — row typography, empty states, duplicate-string fix, duplicate gate |
| 52446941940 | `8d5ba74` | success — queue `contentType`, tabular time labels |
| 52448600407 | `f5f62c2` | success — Settings group headers |
| 52450111364 | `aa3b687` | shared `OkHttpClient` |
| 52466903033 | `e77cd04` | success — TalkBack labels on overflow buttons and artwork badges, `coil3.request.crossfade` import fix |

Artifacts: `Vybora-APK` (`Vybora-release.apk` when keystore secrets are present, otherwise
`Vybora-debug.apk`) with a matching `.sha256`, plus `Vybora-build-logs` on the failure path. The
release job only runs on `main` and refuses anything that is not a universal build.

## 3. UI / UX changes

- **Tokens.** `constants/Dimensions.kt` gained `CONTENT_TYPE_SONG`, and the list rhythm is now
  explicit: 68 dp rows, 52 dp artwork, 10 dp artwork corners, 112/136 dp grids. `Theme.kt`
  (`VyboraShapes`) provides the 12/16/20/24/28 dp shape scale; the tokens are documented in
  `DESIGN.md` §1b and `AGENT.md`.
- **Row hierarchy.** `ui/component/Items.kt` — every list row derives from one base `ListItem`:
  `bodyLarge` + SemiBold title, `bodySmall` + `onSurfaceVariant` subtitle. This single change also
  fixes the `AnnotatedString` subtitle overload used by the "now playing" rows, so titles stop
  competing with subtitles across Home, Search, Library, Queue and Playlist screens at once.
- **Empty states explain themselves.** `no_results_hint` ("Check the spelling, or try an artist,
  album or song name.") and `library_album_empty_hint` ("Albums you save, like or download appear
  here.") are wired into both `no_results_found` call sites in `OnlineSearchResult.kt` and both
  `library_album_empty` call sites (list and grid) in `LibraryAlbumsScreen.kt`.
- **Numerals.** Player elapsed/duration labels use `labelMedium` with
  `fontFeatureSettings = "tnum"`, so the clock stops jittering as digits change.
- **Settings.** Group headers are sentence case and flush with the card edge instead of uppercased
  and indented 8 dp inside an already 16 dp padded screen — the header now lines up with the cards
  and with `NavigationTitle` used everywhere else.
- **Queue/Automix.** Both `itemsIndexed` lists declare
  `contentType = { _, _ -> CONTENT_TYPE_SONG }`, so Compose reuses row slots during reorder instead
  of re-inflating. Keys were already stable.

- **TalkBack labels.**
  - Every overflow (`more_vert`) icon now carries `contentDescription = stringResource(R.string.more_options)`
    across Library, Player, Queue, playlists, search, albums, charts, history and settings — screen
    reader users can discover the menu instead of hearing nothing.
  - Artwork state badges are labelled: liked (`R.string.liked`), in your library
    (`R.string.badge_in_library`), downloaded (`R.string.badge_downloaded`), explicit
    (`R.string.explicit`). New strings `badge_downloaded` and `badge_in_library` were added to
    `values/strings.xml` and pass the duplicate-resource gate.
  - `resources/check_android_resources.py` and all 38 local tests pass.

## 4. Performance

- Shared `OkHttpClient` (`utils/SharedHttp.kt`) for weather, IP lookup, SponsorBlock, Discord asset
  registration and audio export. Each of those previously built its own client, i.e. its own
  connection pool, dispatcher and idle-cleanup thread; on a 3 GB device that is several thread pools
  kept alive for features that are used rarely. Configuration is plain defaults, so request
  behaviour is unchanged. Clients that need interceptors or their own timeouts (Jellyfin, Navidrome,
  Listen Together, extensions, the Discord gateway websocket) intentionally still build their own.
- Lazy list content types (see above) cut composition work when the queue is reordered.
- **Not verified:** no macrobenchmark or `perfetto` trace has been run. The sandbox cannot run an
  emulator, so there are no frame-time or startup numbers in this report. Claims about smoothness
  should be treated as structural (less work per frame, fewer allocations), not measured.

## 5. Security and privacy

- Backups: `android:allowBackup="false"`, `fullBackupContent`/`dataExtractionRules` exclude the
  DataStore/credential paths; guarded by `scripts/tests/test_privacy_config.py`.
- Networking: cleartext is denied by default in `network_security_config.xml` and only the explicit
  local-network domains (Jellyfin/Navidrome self-hosting) may use it; TLS pinning behaviour is
  covered by the same test file.
- Permissions: the manifest surface is asserted in tests so a new permission cannot slip in silently;
  the README documents what each one is for.
- No trackers, no ad SDK, no analytics, no fake premium gating — unchanged and deliberately so.
- Release signing uses a persistent keystore supplied through repository secrets; nothing secret is
  committed.

## 6. Documentation

Root `README.md` was rewritten (18 sections) with consistent Vybora naming, accurate build
instructions (`abi` input: `Universal | Arm64 | Armeabi | X86_64`), honest permission/integration
tables, a privacy section matching the code, and a screenshots section that says plainly that real
screenshots are still to be captured. Fictional setup steps (Firebase, dead Gradle tasks) were
removed from the docs.

## 7. Remaining gaps, in priority order

1. **Encrypted credential storage (highest).** Tokens for Jellyfin, Navidrome, Listen Together and
   Discord still live in plain DataStore files inside the app sandbox. The plan is
   `androidx.security-crypto`'s `EncryptedFile`/`EncryptedSharedPreferences` behind a small
   `TokenStore` interface plus a migration that rewrites existing values on first read. This was not
   attempted here because it touches four repositories and needs more than one verified build to get
   right; it should be done as its own focused change with a migration test.
2. **Device verification.** Cold start, scroll jank, 3 GB / Android 12 behaviour, Bluetooth routing
   and export of long files are all unverified on hardware. Nothing in the reports above should be
   read as a device measurement.
3. **Accessibility audit.** TalkBack labels were added to all overflow buttons (more_options) and
   artwork state badges (liked, in your library, downloaded, explicit), but no TalkBack walkthrough
   or contrast measurement has been recorded. A short manual pass on Home, Player, Queue and
   Settings is the next step.
4. **Screenshots.** The README section exists but is a TODO; capturing consistent dark/light
   screenshots requires a device or emulator.
5. **Artwork placeholders.** 87 `AsyncImage` call sites still use the bundled default artwork with
   inconsistent tinting. A single `SongThumbnail` wrapper with a shared placeholder and crossfade is
   the right fix, but it is a wide, mechanical change that deserves its own verified batch.
6. **Listen Together server list.** Hard-coded defaults remain; a user-editable list with persistence
   is designed but not implemented.
7. **Player sheet radius.** `Player.kt` still contains ad-hoc shape values (3/4/6/12/15/18/24/26 dp)
   next to `BottomSheet`'s 16 dp. Migrating them to `VyboraShapes` is mechanical but visually risky
   without a screenshot loop.

## 8. How to reproduce the checks

```bash
cd vybora-android && python3 -B scripts/check_android_resources.py
cd vybora-android && python3 -B -m unittest discover -s scripts/tests
gh workflow run main.yml --ref arena/7ccffcdf-vybora   # or open a PR; both build
gh run list --limit 5
```
