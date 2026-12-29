package echo.music.iad1tya.listentogether

import java.util.concurrent.TimeUnit
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.SupervisorJob
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.launch
import kotlinx.serialization.Serializable
import kotlinx.serialization.json.Json
import kotlinx.serialization.json.jsonObject
import kotlinx.serialization.json.jsonPrimitive
import okhttp3.OkHttpClient
import okhttp3.Request

@Serializable
data class ListenTogetherServer(
  val name: String,
  val url: String,
  val location: String,
  val operator: String
)

/**
 * The Listen Together server list.
 *
 * A working default is compiled in, and a refresh from the upstream server list replaces it when
 * that fetch succeeds. Everything about the fetch is best-effort: it runs off the main thread,
 * gives up after a few seconds, and leaves the built-in server in place on any failure, so a slow
 * or offline network can never block the Listen Together screen.
 */
object ListenTogetherServers {
  private const val SERVER_JSON_URL =
    "https://raw.githubusercontent.com/EchoMusicApp/Echo-Music/refs/heads/main/app/server.json"

  private val _servers =
    MutableStateFlow(
      listOf(
        ListenTogetherServer(
          name = "Metrolist Server",
          url = "wss://metroserverx.meowery.eu/ws",
          location = "Poland",
          operator = "Metrolist"
        )
      )
    )

  val serversFlow: StateFlow<List<ListenTogetherServer>> = _servers

  val servers: List<ListenTogetherServer>
    get() = _servers.value

  // A private scope rather than GlobalScope, so this work belongs to this object instead of to the
  // whole process and cannot outlive it silently.
  private val refreshScope = CoroutineScope(SupervisorJob() + Dispatchers.IO)

  // Timeouts matter here: this fetch used to be able to sit on a stalled socket indefinitely.
  private val client =
    OkHttpClient.Builder()
      .connectTimeout(5, TimeUnit.SECONDS)
      .readTimeout(5, TimeUnit.SECONDS)
      .callTimeout(8, TimeUnit.SECONDS)
      .build()

  init {
    refreshScope.launch {
      try {
        val request = Request.Builder().url(SERVER_JSON_URL).build()
        val jsonString =
          client.newCall(request).execute().use { response ->
            if (!response.isSuccessful) null else response.body?.string()
          } ?: return@launch

        val jsonObject = Json.parseToJsonElement(jsonString).jsonObject
        val name = jsonObject["name"]?.jsonPrimitive?.content ?: "Hugging Face Sync"
        val url =
          jsonObject["serverUrl"]?.jsonPrimitive?.content
            ?: "wss://devilmi-vivi-music-listen-together.hf.space"
        val region = jsonObject["region"]?.jsonPrimitive?.content ?: "Global - VIVIDH"

        _servers.value =
          listOf(ListenTogetherServer(name = name, url = url, location = region, operator = ""))
      } catch (e: Exception) {
        // Offline, rate-limited or malformed response: the built-in default server stays in place.
      }
    }
  }

  val defaultServerUrl: String
    get() = servers.first().url

  fun findByUrl(url: String): ListenTogetherServer? = servers.firstOrNull { it.url == url }
}
