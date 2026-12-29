package echo.music.iad1tya.ui.theme

import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.ui.graphics.Shape
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * Vybora's spacing scale.
 *
 * Before this existed every screen picked its own gaps, so the same idea ("a little breathing room
 * under a title") was 4dp on one screen, 6dp on another and 8dp on a third, and two adjacent
 * screens never quite agreed on where a section started. The steps below are a 4dp grid with one
 * extra step at 2dp for optical nudges inside a control.
 */
object VyboraSpacing {
  /** Optical nudge: icon to text inside a dense row. */
  val hair = 2.dp

  /** Inside a chip, a badge, a small label. */
  val xxs = 4.dp

  /** Between an icon and its label. */
  val xs = 8.dp

  /** Inside a compact control, a list row's inner gap. */
  val sm = 12.dp

  /** The default gap between stacked blocks. */
  val md = 16.dp

  /** Between a heading and the content under it. */
  val lg = 20.dp

  /** Between two sections. */
  val xl = 24.dp

  /** Between two major sections, and around a screen's edge on large displays. */
  val xxl = 32.dp
}

/**
 * Vybora's radius scale.
 *
 * These are the only corner radii the app is allowed to use. `VyboraShapes` (see Theme.kt) maps
 * the Material 3 shape slots onto the same ladder, so a card, a sheet and a menu agree.
 */
object VyboraRadius {
  /** Chips, small badges, tiny tiles. */
  val xs = 8.dp

  /** Thumbnails and small tiles. Matches `ThumbnailCornerRadius`. */
  val sm = 10.dp

  /** Cards, list tiles, inputs. */
  val md = 16.dp

  /** Sheets and large panels. */
  val lg = 20.dp

  /** Full-bleed panels, the player sheet's top corners. */
  val xl = 24.dp

  /** Pills and fully rounded shapes. */
  val full = 28.dp
}

/**
 * Icon sizes, so an icon next to a title is never a different size from the same icon next to a
 * subtitle on another screen.
 */
object VyboraIconSize {
  val xs = 14.dp
  val sm = 18.dp
  val md = 22.dp
  val lg = 26.dp
  val xl = 34.dp
}

/**
 * The smallest box a control may occupy.
 *
 * Android's accessibility guidance puts the floor at 48dp. Several icon buttons in the app were
 * laid out at 40dp or 42dp, which is under the floor even when the visible glyph is small; the
 * *visual* size stays small while the *touch* box is grown to this size.
 */
val MinTouchTargetSize: Dp = 48.dp

/** The card silhouette used by tiles, banners and panels across the app. */
val VyboraCardShape: Shape = RoundedCornerShape(VyboraRadius.md)

/** The pill silhouette used by chips, badges and segmented controls. */
val VyboraChipShape: Shape = RoundedCornerShape(VyboraRadius.full)

/** The silhouette used by artwork tiles. */
val VyboraArtworkShape: Shape = RoundedCornerShape(VyboraRadius.sm)
