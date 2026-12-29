package echo.music.iad1tya.ui.component

import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.WindowInsetsSides
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.only
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Icon
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.res.painterResource
import androidx.compose.ui.res.stringResource
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import echo.music.iad1tya.R
import echo.music.iad1tya.ui.theme.MinTouchTargetSize
import echo.music.iad1tya.ui.theme.VyboraRadius
import echo.music.iad1tya.ui.theme.VyboraSpacing
import echo.music.iad1tya.ui.theme.VyboraTween

/**
 * The section header used by the home screen, the library and search.
 *
 * It is on about forty screens, so it is also where most of the app's rhythm comes from: the
 * title's size and weight, the gap under it and the size of the "play all" pill are all decided
 * here rather than per screen.
 */
@Composable
fun NavigationTitle(
  title: String,
  modifier: Modifier = Modifier,
  label: String? = null,
  thumbnail: (@Composable () -> Unit)? = null,
  onClick: (() -> Unit)? = null,
  onPlayAllClick: (() -> Unit)? = null,
) {
  // A soft fade on enter. Section headers appear on about forty screens, so this one animation is
  // most of the app's first-impression rhythm; it runs once on entry and stays put afterwards.
  val enterAlpha by
    animateFloatAsState(
      targetValue = 1f,
      initialValue = 0f,
      animationSpec = VyboraTween.normal,
      label = "navigationTitleEnter",
    )
  Row(
    verticalAlignment = Alignment.CenterVertically,
    horizontalArrangement = Arrangement.spacedBy(VyboraSpacing.sm),
    modifier =
      modifier
        .fillMaxWidth()
        .windowInsetsPadding(WindowInsets.systemBars.only(WindowInsetsSides.Horizontal))
        .clickable(enabled = onClick != null) { onClick?.invoke() }
        .padding(horizontal = VyboraSpacing.md, vertical = VyboraSpacing.xs)
        .graphicsLayer { alpha = enterAlpha }
  ) {
    thumbnail?.invoke()

    Column(verticalArrangement = Arrangement.Center, modifier = Modifier.weight(1f)) {
      label?.let { label ->
        Text(
          text = label,
          style = MaterialTheme.typography.labelLarge,
          color = MaterialTheme.colorScheme.onSurfaceVariant,
          overflow = TextOverflow.Ellipsis,
        )
      }

      Text(
        text = title,
        // A section heading is an editorial element, not a row label: it is set one step above
        // the body type, and the tracking is pulled in so a long heading still fits on a phone.
        style = MaterialTheme.typography.titleLarge,
        fontWeight = FontWeight.Bold,
        letterSpacing = (-0.3).sp,
        color = MaterialTheme.colorScheme.onSurface,
        overflow = TextOverflow.Ellipsis,
        maxLines = 1,
      )
    }

    onPlayAllClick?.let { playAllClick ->
      // The pill is 34dp tall but the touch area around it is 48dp, so the button can be
      // pressed with a thumb without the header growing to fit it.
      Box(
        modifier =
          Modifier.size(MinTouchTargetSize)
            .clip(RoundedCornerShape(VyboraRadius.pill))
            .clickable(onClick = playAllClick)
            .semantics { role = Role.Button },
        contentAlignment = Alignment.Center,
      ) {
        Box(
          modifier =
            Modifier.heightIn(min = 34.dp)
              .clip(RoundedCornerShape(VyboraRadius.pill))
              .background(MaterialTheme.colorScheme.surfaceContainerHigh.copy(alpha = 0.7f))
              .border(
                width = 1.dp,
                color = MaterialTheme.colorScheme.onSurfaceVariant.copy(alpha = 0.35f),
                shape = RoundedCornerShape(VyboraRadius.pill)
              )
              .padding(horizontal = 14.dp),
          contentAlignment = Alignment.Center,
        ) {
          Text(
            text = stringResource(R.string.play_all),
            style = MaterialTheme.typography.labelMedium,
            color = MaterialTheme.colorScheme.onSurface
          )
        }
      }
    }

    if (onClick != null) {
      Icon(
        painter = painterResource(R.drawable.arrow_forward),
        contentDescription = null,
        tint = MaterialTheme.colorScheme.onSurfaceVariant,
        modifier = Modifier.size(20.dp).padding(start = 2.dp)
      )
    }
  }
}
