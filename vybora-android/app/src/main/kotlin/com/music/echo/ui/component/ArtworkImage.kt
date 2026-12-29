package echo.music.iad1tya.ui.component

import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.layout.ContentScale
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.unit.dp
import coil3.compose.AsyncImage
import coil3.compose.AsyncImagePainter
import coil3.request.CachePolicy
import coil3.request.ImageRequest
import coil3.request.crossfade
import com.valentinilk.shimmer.shimmer
import echo.music.iad1tya.R
import echo.music.iad1tya.constants.ThumbnailCornerRadius
import echo.music.iad1tya.ui.utils.resize

/**
 * How the tile looks while the picture is still on its way.
 *
 * Lists use [Tone], which is a flat gradient and costs nothing to draw; hero artwork uses
 * [Shimmer], which animates but is only ever on screen once or twice.
 */
enum class ArtworkLoadingStyle {
  Tone,
  Shimmer,
}

/**
 * What is drawn under the picture while it is missing.
 *
 * [Tile] is the default for artwork the user looks at: a tonal tile with a note in it, so a
 * track with no cover reads as "no cover" instead of "still loading". [None] is for decorative
 * images that sit behind a scrim or a gradient, where a tile would show up as a stray rectangle.
 */
enum class ArtworkPlaceholderStyle {
  Tile,
  None,
}

/**
 * The one way artwork is drawn in Vybora.
 *
 * Before this existed every `AsyncImage` call site decided for itself what to show while the
 * picture was still arriving and what to show when it never arrived. Most showed nothing, so a
 * list of albums was a column of blank squares for the second or two it took to load, and a track
 * with no cover was indistinguishable from a track that had not loaded yet. Three sites had a
 * placeholder and the rest did not, so the same album looked different in the home grid than it
 * did in the queue.
 *
 * This wrapper gives all of them the same three states:
 *
 *  - **Loading** — a tonal tile, so the slot is visibly a placeholder rather than a hole in the
 *    layout.
 *  - **Missing** — the same tile with a note glyph in it, for a track that simply has no cover.
 *  - **Failed** — the missing state again, so a broken URL does not look like a bug.
 *
 * The picture fades in over the placeholder instead of popping, which is the difference between a
 * screen that feels finished and one that feels busy.
 */
@Composable
fun ArtworkImage(
  model: Any?,
  contentDescription: String?,
  modifier: Modifier = Modifier,
  contentScale: ContentScale = ContentScale.Crop,
  shape: Shape = RoundedCornerShape(ThumbnailCornerRadius),
  alignment: Alignment = Alignment.Center,
  alpha: Float = 1f,
  colorFilter: ColorFilter? = null,
  loadingStyle: ArtworkLoadingStyle = ArtworkLoadingStyle.Tone,
  placeholderStyle: ArtworkPlaceholderStyle = ArtworkPlaceholderStyle.Tile,
  missingIcon: Int = R.drawable.ic_artwork_placeholder,
  onError: ((AsyncImagePainter.State.Error) -> Unit)? = null,
) {
  val hasModel = !(model == null || (model is String && model.isBlank()))

  var state by
    remember(model) {
      mutableStateOf(if (hasModel) ArtworkState.Loading else ArtworkState.Missing)
    }

  val tileColor = MaterialTheme.colorScheme.surfaceContainerHigh
  val tileHighlight = MaterialTheme.colorScheme.surfaceContainerHighest
  val showTile = placeholderStyle == ArtworkPlaceholderStyle.Tile

  Box(
    modifier = modifier.clip(shape).background(if (showTile) tileColor else androidx.compose.ui.graphics.Color.Transparent),
    contentAlignment = Alignment.Center,
  ) {
    // The tonal tile is always underneath, so a fast network never shows a flash of the
    // window background through the artwork.
    if (showTile) {
      Box(
        modifier =
          Modifier.fillMaxSize()
            .then(
              if (loadingStyle == ArtworkLoadingStyle.Shimmer) Modifier.shimmer() else Modifier
            )
            .background(Brush.verticalGradient(listOf(tileHighlight, tileColor, tileHighlight)))
      )
    }

    AnimatedVisibility(
      visible = showTile && state == ArtworkState.Missing,
      enter = fadeIn(animationSpec = tween(durationMillis = 220)),
      exit = fadeOut(animationSpec = tween(durationMillis = 120)),
    ) {
      Image(
        painter = painterResource(missingIcon),
        contentDescription = null,
        colorFilter =
          ColorFilter.tint(MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.55f)),
        modifier = Modifier.fillMaxSize().padding(ArtworkGlyphInset),
      )
    }

    AsyncImage(
      model = model,
      contentDescription = contentDescription,
      contentScale = contentScale,
      alignment = alignment,
      alpha = alpha,
      colorFilter = colorFilter,
      onLoading = { if (hasModel) state = ArtworkState.Loading },
      onSuccess = { if (hasModel) state = ArtworkState.Loaded },
      onError = {
        state = ArtworkState.Missing
        onError?.invoke(it)
      },
      modifier = Modifier.fillMaxSize(),
    )
  }
}

/**
 * The placeholder glyph's inset.
 *
 * A note glyph that fills the whole tile reads as a broken image; one that sits comfortably
 * inside reads as artwork that is not there yet.
 */
private val ArtworkGlyphInset = 12.dp

/**
 * The image request for a piece of artwork, remembered per URL.
 *
 * Every artwork call site used to build its `ImageRequest` inline, which means a fresh request
 * object was allocated every time the row recomposed - once per scroll frame for a list, and
 * once per playback tick for the player. Depending on how the image loader compares requests,
 * that also means the picture is asked for again instead of being served from the cache.
 *
 * Remembering the request per URL keeps the object stable for as long as the picture does.
 */
@Composable
fun rememberArtworkRequest(
  url: String?,
  width: Int? = 544,
  height: Int? = width,
  crossfade: Boolean = false,
): ImageRequest? {
  val context = LocalContext.current
  return remember(url, width, height, crossfade) {
    url?.let {
      ImageRequest.Builder(context)
        .data(if (width == null) it else it.resize(width, height))
        .memoryCachePolicy(CachePolicy.ENABLED)
        .diskCachePolicy(CachePolicy.ENABLED)
        .networkCachePolicy(CachePolicy.ENABLED)
        .crossfade(crossfade)
        .build()
    }
  }
}

/** Which of the three artwork states the tile is currently in. */
private enum class ArtworkState {
  Loading,
  Loaded,
  Missing,
}
