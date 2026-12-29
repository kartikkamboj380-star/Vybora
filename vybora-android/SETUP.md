# Setup

How to get the Vybora Android app building locally. Everything here was checked against the Gradle
files in this directory; if something drifts, the Gradle files win and this page should be fixed.

## Prerequisites

| Tool | Version | Notes |
| --- | --- | --- |
| JDK | 21 | The build uses a Java 21 toolchain (`jvmToolchain(21)`); JDK 17 will not work |
| Android SDK platform | `platforms;android-37.0` | `compileSdk = 37` |
| Android build tools | `build-tools;36.0.0` | |
| NDK | `28.2.13676358` | Pinned in `app/build.gradle.kts`; the native `vibrafp` module will not build without it |
| CMake | `3.22.1` | |
| Git | any recent | |
| Disk | ~10 GB | Gradle cache plus native compilation |

Installing the SDK pieces with the command-line tools:

```bash
sdkmanager --install "platform-tools" "platforms;android-37.0" \
  "build-tools;36.0.0" "ndk;28.2.13676358" "cmake;3.22.1"
```

## 1. Clone

```bash
git clone https://github.com/kartikkamboj380-star/Vybora.git
cd Vybora/vybora-android
```

## 2. Point Gradle at your SDK

```bash
cp local.properties.template local.properties
```

Then edit `sdk.dir` in `local.properties`:

```properties
# macOS
sdk.dir=/Users/<you>/Library/Android/sdk
# Linux
sdk.dir=/home/<you>/Android/sdk
# Windows
sdk.dir=C\:\\Users\\<you>\\AppData\\Local\\Android\\sdk
```

`local.properties` is git-ignored and must never be committed.

## 3. Optional credentials

These are only needed for the features that use them. They are read at build time from
`local.properties` (preferred) or environment variables, and are never committed:

```properties
# Last.fm scrobbling
LASTFM_API_KEY=
LASTFM_SECRET=

# GitHub OAuth
GH_CLIENT_ID=
GH_CLIENT_SECRET=
```

There is **no Firebase setup step**: this app has no Firebase, analytics or crash-reporting SDK in
its dependency graph, so no `google-services.json` is involved anywhere.

## 4. Build

```bash
# default flavor: no Google Play Services
./gradlew :app:assembleUniversalFossDebug

# with Google Cast
./gradlew :app:assembleUniversalGmsDebug
```

On Windows use `.\gradlew.bat`.

Two flavor dimensions decide the task name:

| Dimension | Values |
| --- | --- |
| `variant` | `foss` (default), `gms` |
| `abi` | `universal`, `arm64`, `armeabi`, `x86`, `x86_64` |

So `:app:assembleArm64FossRelease` is also valid. APKs are written to
`app/build/outputs/apk/<flavor>/<buildType>/`.

## 5. Release signing

Release builds (`type = release`) are minified, shrunk and require a keystore that is **not** in this
repository. `app/build.gradle.kts` looks for `keystore.jks` in this directory first and then
`app/keystore/release.keystore`, and reads the passwords and alias from the environment:

```bash
export STORE_PASSWORD=...
export KEY_ALIAS=...
export KEY_PASSWORD=...
./gradlew :app:assembleUniversalGmsRelease
```

Without a keystore the release variant cannot be built. Debug builds use the standard debug keystore
at `~/.android/debug.keystore` and get an `applicationIdSuffix` of `.debug`, so a debug build and a
release build can be installed side by side.

## 6. Checks before opening a pull request

```bash
./gradlew :app:testUniversalFossDebugUnitTest    # JVM unit tests (app/src/test)
./gradlew :app:lintUniversalFossDebug            # Android Lint, config in app/lint.xml
./gradlew spotlessCheck                          # formatting

# repository checks that do not need an Android SDK
python3 -B scripts/check_android_resources.py
python3 -B -m unittest discover -s scripts/tests
```

## Building an APK with GitHub Actions

The active workflow lives at the **repository root**: `.github/workflows/main.yml`.

1. Open the repository's **Actions → Build Vybora APK** workflow.
2. Choose **Run workflow**, pick the branch, run it.
3. Download **Artifacts → Vybora-APK** when the run finishes.
4. Install `Vybora-debug.apk`; the attached `.sha256` verifies the download.

The default run builds the universal GMS debug variant for Android 8.0+. Because a fresh debug key is
generated on each runner, you may have to uninstall a previous CI debug build before installing a new
one — which deletes that build's local data.

### Publishing a release with a persistent key

The release job signs with **repository secrets** when they exist and falls back to the debug build
when they do not, so signature continuity no longer depends on a throwaway key:

| Secret | Content |
| --- | --- |
| `VYBORA_KEYSTORE_BASE64` | base64 of your keystore (`base64 -w0 keystore.jks`) |
| `VYBORA_KEYSTORE_PASSWORD` | store password |
| `VYBORA_KEY_ALIAS` | key alias |
| `VYBORA_KEY_PASSWORD` | key password |

With those set, run the workflow with a `release_tag` input; the published APK is the signed release
build and the release notes say so. Without them, the artifact is the debug-signed universal build and
the notes say that instead. Nothing secret is ever committed: the keystore is decoded from the secret
at build time and is outside the checkout.

## Troubleshooting

| Problem | Cause / fix |
| --- | --- |
| `SDK location not found` | Missing `local.properties` or a wrong `sdk.dir` |
| NDK / CMake errors | Install exactly `ndk;28.2.13676358` and `cmake;3.22.1` |
| Wrong Java version / toolchain error | Use JDK 21 and make sure `JAVA_HOME` points at it |
| Release build fails on signing | Keystore missing or the three environment variables unset |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Different signing key: uninstall the older install first (this deletes app data) |
| Gradle sync is slow or offline | The first sync downloads Gradle, AGP and the Compose compiler; it needs network access |

## Confidential files — never commit

- `local.properties` (SDK path, optional API keys)
- `gradle.properties` (may hold signing credentials)
- `*.keystore`, `*.jks`
- `app/keystore/`

These are covered by `.gitignore`. If you ever commit one by accident, rotate the credentials: removing
the file in a later commit does not remove it from history.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) for the process, [DESIGN.md](DESIGN.md) for the design system
any UI change must follow, and [LICENSE](LICENSE) for GPL-3.0.
