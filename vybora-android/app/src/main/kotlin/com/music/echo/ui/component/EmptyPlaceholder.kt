package echo.music.iad1tya.ui.component

import androidx.annotation.DrawableRes
import androidx.compose.foundation.Image
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.animation.core.Animatable
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.remember
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.ColorFilter
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import echo.music.iad1tya.ui.theme.VyboraTween

/**
 * The one empty state used across the app.
 *
 * The look is deliberately quiet: a soft tonal disc instead of a full-bleed icon, the message in
 * the readable text style, and an optional supporting line and action. Everything is centred and
 * capped in width so a long string wraps into a paragraph instead of running edge to edge, which is
 * what used to happen on narrow screens.
 */
@Composable
fun EmptyPlaceholder(
  @DrawableRes icon: Int,
  text: String,
  modifier: Modifier = Modifier,
  supportingText: String? = null,
  action: (@Composable () -> Unit)? = null,
) {
  // A calm fade-and-rise on enter, so an empty screen feels like it settles into place instead of
  // popping in. It animates once on first composition and never re-triggers on recomposition.
  val enterProgress = remember { Animatable(0f) }
  LaunchedEffect(Unit) { enterProgress.animateTo(1f, animationSpec = VyboraTween.normal) }
  Column(
    horizontalAlignment = Alignment.CenterHorizontally,
    verticalArrangement = Arrangement.Center,
    modifier =
      modifier
        .fillMaxSize()
        .padding(horizontal = 32.dp, vertical = 24.dp)
        .graphicsLayer {
          translationY = 10.dp.toPx() * (1f - enterProgress.value)
          alpha = enterProgress.value
        },
  ) {
    Box(
      modifier =
        Modifier
          .size(96.dp)
          .clip(CircleShape)
          .background(MaterialTheme.colorScheme.surfaceContainerHighest.copy(alpha = 0.6f)),
      contentAlignment = Alignment.Center,
    ) {
      Image(
        painter = painterResource(icon),
        contentDescription = null,
        colorFilter = ColorFilter.tint(MaterialTheme.colorScheme.onSurfaceVariant),
        modifier = Modifier.size(40.dp),
      )
    }

    Spacer(Modifier.height(20.dp))

    Text(
      text = text,
      style = MaterialTheme.typography.titleMedium,
      fontWeight = FontWeight.SemiBold,
      color = MaterialTheme.colorScheme.onSurface,
      textAlign = TextAlign.Center,
      modifier = Modifier.widthIn(max = 320.dp),
    )

    if (supportingText != null) {
      Spacer(Modifier.height(8.dp))
      Text(
        text = supportingText,
        style = MaterialTheme.typography.bodyMedium,
        color = MaterialTheme.colorScheme.onSurfaceVariant,
        textAlign = TextAlign.Center,
        modifier = Modifier.widthIn(max = 320.dp),
      )
    }

    if (action != null) {
      Spacer(Modifier.height(20.dp))
      action()
    }
  }
}
