package echo.music.iad1tya.ui.theme

import androidx.compose.animation.core.AnimationSpec
import androidx.compose.animation.core.CubicBezierEasing
import androidx.compose.animation.core.Easing
import androidx.compose.animation.core.FiniteAnimationSpec
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut

/**
 * The one place Vybora's motion lives.
 *
 * Before this, every screen picked its own durations and easings: a list item faded in over 120ms
 * on one screen and 600ms on another, a button sprang on one and linearly slid on the next, and the
 * same interaction felt like two different apps depending on where you were. The specs below are the
 * single source of truth, so the whole app moves with one rhythm:
 *
 *  - [VyboraAnim.VyboraEasing] is a calm, deliberate curve — a fast start and a soft landing, the
 *    same emphasis the navigation transitions already used.
 *  - [VyboraTween.fast] is for micro-feedback (a badge, a state change, a thumbnail crossfade).
 *  - [VyboraTween.normal] is the default for anything the eye follows (a title, a pill, a card).
 *  - [VyboraTween.slow] is for full-screen presence (backgrounds, large artwork, sheet transitions).
 *  - [VyboraSpring] is for anything that should feel physical — buttons, knobs, the play control.
 *
 * Prefer these over raw `tween(...)` calls so durations and easing stay consistent across the app.
 */
object VyboraAnim {

  /**
   * The app's signature easing. It accelerates gently out of the start and settles softly, which
   * reads as "premium" rather than "snappy" or "mechanical".
   */
  val VyboraEasing: Easing = CubicBezierEasing(0.2f, 0.0f, 0.0f, 1.0f)
}

/** Shared tween specs, all on [VyboraAnim.VyboraEasing]. */
object VyboraTween {

  /** Micro-feedback: state ticks, badges, small crossfades. */
  val fast: FiniteAnimationSpec<Float> =
    tween(durationMillis = 160, easing = VyboraAnim.VyboraEasing)

  /** The default: titles, pills, cards, controls. */
  val normal: FiniteAnimationSpec<Float> =
    tween(durationMillis = 300, easing = VyboraAnim.VyboraEasing)

  /** Full-screen presence: backgrounds, hero artwork, large sheet moves. */
  val slow: FiniteAnimationSpec<Float> =
    tween(durationMillis = 480, easing = VyboraAnim.VyboraEasing)
}

/** A tactile spring for controls that should feel physical rather than timed. */
object VyboraSpring {

  /** A calm, slightly underdamped spring — responsive but never bouncy. */
  val control: AnimationSpec<Float> = spring(dampingRatio = 0.65f, stiffness = Spring.StiffnessMedium)

  /** A softer spring for larger, weightier movements. */
  val gentle: AnimationSpec<Float> = spring(dampingRatio = 0.8f, stiffness = Spring.StiffnessLow)
}

/** Enter/exit builders on the shared specs, so call sites stay short and consistent. */
object VyboraFade {
  fun enter(spec: FiniteAnimationSpec<Float> = VyboraTween.fast) = fadeIn(animationSpec = spec)
  fun exit(spec: FiniteAnimationSpec<Float> = VyboraTween.fast) = fadeOut(animationSpec = spec)
}
