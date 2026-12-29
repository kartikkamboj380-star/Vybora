# Privacy policy for Vybora

**Last updated: 2026-12-29**

This policy describes what the Vybora Android app actually does, based on its source code. Where the
app's behaviour and this document disagree, that is a bug — please report it.

Vybora is a free, ad-free, open-source music client (GPL-3.0). It is not affiliated with YouTube,
Google, Discord, Last.fm, Jellyfin, Navidrome or Spotify.

## Summary

- No advertising SDK, no analytics SDK, no third-party crash reporter, no user accounts with us.
- No data about you is sent to the Vybora project. There is no Vybora backend that receives anything.
- What the app stores (playlists, history, play counts, downloads, preferences, logins) is stored on
  your device.
- Logins and preferences are excluded from Android cloud backup and device-to-device transfer.
- Traffic goes to the third-party services required by the features you use, described below.

## What the app stores on your device

| Data | Where | Why |
| --- | --- | --- |
| Playlists, likes, history, play counts, statistics | local database (Room/SQLite) | the features themselves |
| Settings and preferences | DataStore / SharedPreferences | remember your choices |
| YouTube session cookie, visitor data, sync IDs | DataStore (`settings`) | only if you sign in; keeps you signed in |
| Discord access and refresh tokens | DataStore (`settings`) | only if you connect Discord presence |
| Jellyfin / Navidrome server address, user and credentials | SharedPreferences (`jellyfin_prefs`, `navidrome_prefs`) | only if you add a self-hosted server |
| Downloaded audio, cached artwork, cache files | app-private storage | offline playback and fast scrolling |
| Crash information | app-private storage | shown in-app so you can attach it to a bug report if you choose |

## What leaves your device

Only the requests a feature needs, to the service that provides it:

- **YouTube / YouTube Music endpoints** — search, playback streams, artwork, account data when signed
  in. Subject to Google's own privacy policy.
- **Lyrics providers** — the track metadata needed to look up lyrics for the song you are playing.
- **Artwork and metadata services** — thumbnails, canvases and metadata lookups.
- **Listen Together** — the server you join relays playback state (current track, position, pause
  state) to the other people in that session. Nothing is sent when you are not in a session.
- **Discord** — only when you connect rich presence, and only the now-playing information you enable.
- **Last.fm** — only when scrobbling is configured, and only your scrobble events.
- **Jellyfin / Navidrome** — only servers you configure yourself.
- **Optional AI/lyrics-translation and Odesli/Song.link features** — only when you use them; API keys,
  where required, are yours and stay on the device.
- **Optional weather-aware home customisation** — a coarse location and/or IP-based lookup, only when
  you enable that feature.

Vybora does not sell, share or broker any of this. The project has no server of its own and no
telemetry endpoint to send it to.

## Advertising and tracking

The app contains no advertising SDKs, no analytics SDKs and no tracking libraries. There is no
behavioural profiling, no advertising ID access that the app asks for, and no data broker integration.
Its dependency list is public and can be audited in
[`app/build.gradle.kts`](app/build.gradle.kts) and [`gradle/libs.versions.toml`](gradle/libs.versions.toml).

## Backups

Android's cloud backup and device-to-device transfer exclude: the DataStore file holding the session
cookie and Discord tokens, the WebView profile that may hold OAuth cookies, the Jellyfin/Navidrome
preferences, the automotive artwork secret, downloaded media and playback caches. See
[`backup_rules.xml`](app/src/main/res/xml/backup_rules.xml) and
[`data_extraction_rules.xml`](app/src/main/res/xml/data_extraction_rules.xml).

## Permissions

Each permission maps to a visible feature, and optional ones can stay denied: notifications and
foreground services (playback controls), read-audio (local library only), microphone (music
recognition only, when you start it), location (optional weather customisation, `gms` flavour),
Bluetooth-connect (showing the connected output device). Full table with reasoning:
[`README.md`](../README.md#permissions-and-why-they-exist).

## Children

Vybora is a general-purpose music client with no social features beyond optional Listen Together
sessions you start yourself. It does not knowingly collect data from anyone, including children,
because it does not collect data at all.

## Your choices

- **Remove a login:** *Settings → Account → sign out* deletes the stored session.
- **Delete everything:** *Settings → Storage* clears caches and downloads; uninstalling the app removes
  all app-private data, which is the only copy of it.
- **Stay signed out:** every streaming, download and local-playback feature works without an account.
- **Turn features off:** each integration (Discord, Last.fm, Listen Together, weather) can be disabled
  and then sends nothing.

## Security

Session material is stored in app-private storage, which Android's sandbox protects from other apps.
It is excluded from backups as described above. Public endpoints use HTTPS and Listen Together uses
WSS. Plain HTTP is permitted only so self-hosted servers on your own network keep working. Session
values are not individually Keystore-encrypted yet; that hardening is tracked in the root README's
"Known gaps" section. Logging is enabled in debug builds only and does not print tokens or cookies.

## Changes

Material changes to this policy will be made in this file in the repository, with the date above
updated. There is no separate mailing list because the project has no server and no accounts.

## Contact

Open an issue at
<https://github.com/kartikkamboj380-star/Vybora/issues>. For vulnerabilities, use GitHub's private
vulnerability reporting — see [SECURITY.md](SECURITY.md).
