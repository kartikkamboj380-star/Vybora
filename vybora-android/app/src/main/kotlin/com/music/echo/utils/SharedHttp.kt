package echo.music.iad1tya.utils

import okhttp3.OkHttpClient

/**
 * One process-wide [OkHttpClient] for the small integrations that do not need their own
 * configuration (weather, IP lookup, SponsorBlock, Discord asset registration, audio export).
 *
 * Each `OkHttpClient()` used to build its own connection pool, dispatcher and idle-cleanup thread,
 * so a handful of rarely used features kept several thread pools alive on a low-memory device for
 * no benefit. Sharing one client keeps a single pool and a single idle-cleanup thread; callers that
 * need interceptors or different timeouts (Jellyfin, Navidrome, Listen Together, extensions) keep
 * building their own instances.
 *
 * Plain default configuration on purpose: every request behaves exactly like it did before.
 */
object SharedHttp {
  val client: OkHttpClient by lazy { OkHttpClient() }
}
