# Vybora Design Guidelines

Vybora follows a **custom, modern aesthetic** that blends some Material Design principles with unique, iOS-inspired patterns. 

This document is the definitive guide for designing and implementing UI in the Vybora codebase. All new UI work and refactors must follow these custom principles rather than strictly adhering to Google's Material Design 3 spec.

---

## 1. Color System & Theming

We use a dynamic color system, but apply it in a custom way to achieve a unique look.

### Dynamic Color & Seed
*   **Dynamic First:** Colors must come from `MaterialTheme.colorScheme`. For devices running Android 12+, dynamic system colors are extracted. On older devices, the default theme seed `0xFF927BFF` is used to generate the palette using `materialKolor`.
*   **Translucency:** A core part of the Vybora look is translucent surfaces. For example, cards often use `surfaceVariant.copy(alpha = 0.3f)` rather than solid M3 container colors.

### Semantic Color Roles
Use the correct semantic color roles as defined by our theme:
*   **Primary (`primary` / `onPrimary`):** Used for the most prominent components across the app, active states, and filled buttons.
*   **Surface (`surface` / `onSurface`):** Backgrounds for the app and solid menus.
*   **Translucent Surfaces:** Custom translucent backgrounds (like `surfaceVariant.copy(alpha = 0.3f)`) are heavily used for cards, segmented buttons, and grouped lists to create a softer, layered aesthetic.

---

## 1b. Shape, Size and Spacing Tokens

Two files own the numbers, and screens should read them rather than inventing new ones:

- **`ui/theme/Theme.kt` → `VyboraShapes`** — the single Material 3 shape scale:
  `extraSmall 12dp`, `small 16dp`, `medium 20dp`, `large 24dp`, `extraLarge 28dp`.
  Before this existed, only `extraSmall` was overridden (to 24dp) and everything else silently kept
  the M3 defaults (8/12/16), so menus, chips and cards from different screens disagreed about radii.
  Components that ask `MaterialTheme.shapes.*` now get one monotonic scale.
- **`core/…/constants/Dimensions.kt`** — the layout rhythm used by every list and grid:
  `ListItemHeight 68dp`, `ListThumbnailSize 52dp`, `ThumbnailCornerRadius 10dp`,
  `GridThumbnailHeight 136dp`, `SmallGridThumbnailHeight 112dp`, plus the player, toolbar and sheet
  heights. Change a list row in one place, not in each screen.

**Spacing rhythm:** 4dp base, 8/12/16 as the common steps, 16dp side padding for screen content and
section headers, 24dp between logical blocks. Rows keep 68dp height so a 52dp thumbnail has 8dp of
breathing room above and below.

**Empty states:** use `EmptyPlaceholder(icon, text, supportingText = …, action = …)`. It renders a
soft tonal disc (96dp) around a 40dp icon, the message in `titleMedium` semibold, and centres a
paragraph capped at 320dp. Do not hand-roll a Column of icon + text on a new screen.

**Section headers:** `NavigationTitle` is sentence case, `titleMedium` bold, `onSurface`, 16dp side
padding, with an optional 32dp "Play all" pill. Do not reintroduce uppercase section titles.

---

## 2. Liquid Glass System (Glassmorphism)

A signature part of Vybora's design is the **Liquid Glass** effect, which provides high-quality blur, refraction, and translucency to navigation bars, headers, and media players.

### Core Implementation
The Liquid Glass effect is driven by a custom `Modifier.liquidGlass()` extension found in `GlassEffect.kt`. It utilizes a heavily customized RenderEffect pipeline (available on Android 12 / API 31+) over a recorded `Backdrop`.

```kotlin
// Basic Usage
Modifier.liquidGlass(
    config = LocalGlassEffectConfig.current,
    shape = RoundedCornerShape(24.dp),
    applyEdgeEffects = true // Set to false for full-screen surfaces
)
```

### Technical Details & Parameters

1. **Backdrop Resolution Scaling:** To maintain high performance, the glass surface records and processes its backdrop at a lower resolution (down to `33%`), relying on the blur to hide the upscaling. The `glassResolutionScale` function dynamically adjusts this based on the requested blur radius.
2. **API Requirements:** Glass requires Android 12 (`Build.VERSION_CODES.S`). Devices on older versions gracefully fall back to solid/standard transparency by checking `isGlassSupported()`.
3. **Lens Refraction (Edge Effects):** Small pills (like floating bottom bars) read as physical glass by applying edge effects. These include lens refraction (`lensHeight`, `lensAmount`), a specular highlight rim (`Highlight.Default`), and a drop shadow (`Shadow.Default`). **Note:** These are enabled via `applyEdgeEffects = true` and rely on `CornerBasedShape`s. (Using a non-corner-based shape throws `UnsupportedOperationException`).
4. **Full-Screen Blur Tuning:** For large surfaces like the full-screen player background, edge effects should be disabled (`applyEdgeEffects = false`) to avoid a stray band of light. Instead, they use a `PLAYER_BLUR_MULTIPLIER` (4x the standard pill blur) to match the deep-blurred material seen in Apple Music.

### Color and Vibrancy
*   **Vibrancy:** Configurable saturation multiplier (default `1.5x` saturation) applies directly via `colorControls` RenderEffect.
*   **Surface Tint:** Apple's glass is typically a light material on light content and dark on dark. If `surfaceTintColor` is unspecified, it defaults to `0xFFFAFAFA` for light mode and `0xFF121212` for dark mode, layered with a typical `surfaceOpacity` of `0.4f`.
*   **Flat Integration:** Action buttons (like FABs or overflow menus) placed on top of Liquid Glass surfaces must use flat elevations (`elevation = 0.dp`). M3 drop shadows interact poorly with translucent layers and will render as ugly dark blobs beneath the component.

---

## 3. Components in Detail

Do NOT strictly force Material 3 components if they break the app's custom aesthetic. Match the existing components found in the app.

### Buttons & Controls
*   **Segmented Controls:** We frequently use custom segmented buttons (e.g., Row with rounded buttons) rather than M3 standard tabs or segmented buttons.
*   **Rounded Shapes:** Elements heavily lean towards large corner radii (`RoundedCornerShape(24.dp)` or `CircleShape`), providing a friendlier, softer UI.
*   **Settings Groups:** We use a grouped-list style (similar to iOS Settings) by encapsulating lists within a `surfaceContainerHighest` card with `24.dp` corners, rather than separate pill cards.

### Cards & Surfaces
*   **Custom Cards:** Unlike standard M3 cards (which use solid `surfaceContainer` colors), Vybora cards typically use:
    *   *Container:* `surfaceVariant.copy(alpha = 0.3f)`
    *   *Shape:* `RoundedCornerShape(24.dp)` or `28.dp`
    *   *Elevation:* 0.dp (flat, translucent look).
*   Grouped items within cards are a common pattern.

### Navigation & Headers
*   **Top App Bars:** We often use custom implementations or standard `TopAppBar` rather than `LargeTopAppBar`. Headers are sometimes manually placed over scrolling content with custom fade-in animations rather than using standard M3 `Scaffold` scroll behaviors.
*   **Bottom Navigation Bar:** Custom floating tab bars (`ui/component/floatingtabbar/`) are preferred over the standard M3 `NavigationBar`.

---

## 4. Typography & Iconography

*   **Typography:** Always use `MaterialTheme.typography` but respect the app's established font weights and sizes. Vybora leans towards bold, expressive headers and softer, highly legible body text.
*   **Iconography:** We use a mix of Material Symbols/Icons Extended (`androidx.compose.material.material-icons-extended`) and custom SVG drawables. Check `scripts/compose_svg_drawable.py` and existing drawables before importing new vector assets to avoid duplication.
*   **Restored source assets:** Keep the existing primary Vybora identity. `icon.png` (dark background) and `ic_launcher_nobg.png` (transparent) rasterize `ic_vybora_mark.xml` for bitmap-based consumers; `branding_aliases.xml` connects primary drawable/mipmap names without copying Echo primary logos. The original legacy/custom icon foregrounds and UI artwork are restored from the base project, not replaced by blank placeholders. Typography uses the bundled BBH Bartle, Outfit, Plus Jakarta Sans, and official open-licensed Google Sans Flex; `sans_flex` aliases that same font. See `third_party/README.md` and the APK-packaged font licenses.
*   **Vybora About card:** Keep the existing centered Vybora mark, title/tagline, and compact version/debug badges with 8dp rounded corners. Build-only import corrections must not change the card's spacing or add an updater interface.
*   **Vybora system branding:** Reuse the V silhouette from `ic_vybora_mark.xml`, rather than introducing a different logo. The Quick Settings resource `ic_qs_vybora_logo.xml` is a single white 24dp vector so the system can apply its own tile tint. The TV banner is a 320×180 landscape vector (`mipmap-anydpi/tv_banner.xml`) with the existing two-stroke mark centered on `vybora_splash_background`; its accent uses `vybora_accent`. Both resources are referenced by the manifest and must remain available in the base configuration.

---

## 5. Extending the Design System

Before adding a brand new UI component, always check `ui/component/` to see if an existing one already implements our conventions.

**Key Rule:** When working on UI, **look at the existing screens** (like the original Listen Together or Settings screens) and copy their specific visual style, spacing, and modifier chains. Do NOT refactor existing screens to match standard Material 3 unless explicitly requested. Our custom aesthetic takes precedence over M3 guidelines.


## Music Flow

Vertical swipe discovery, laid out like a Resso-style "For You" page (interaction pattern only — no copied assets).

*   **Full-bleed artwork:** Black base, the artwork blurred (`blur(80.dp)` on API 31+) as a tinted backdrop, and the sharp artwork as a centred square with 24dp side padding and 24dp rounded corners. A page-wide scrim darkens the top (0.45) and bottom (0.8 → 0.95) for text contrast. Muted Canvas replaces the square on the active playing page only.
*   **Lyrics first:** Under the transparent top bar, the current synced line in `headlineMedium` ExtraBold white, the next line in `titleLarge` at 45% white. The pair advances at the next lyric timestamp with a 280ms upward slide/fade (24dp incoming travel, 12dp outgoing travel, 180ms outgoing fade) and smooth height changes; backward seeks reverse the slide. Reduced motion disables transitions. Position is sampled every 50ms, including paused seeks, with the saved per-song timing offset applied. Intros and timestamped instrumental gaps keep the upcoming line dimmed until its timestamp. Hidden when no synced lyrics exist.
*   **Metadata:** Bottom-left title (`headlineSmall`, bold), artist (`titleMedium`, 75% white) followed by an outlined "View artist" pill (1dp 40% white border, 24dp radius).
*   **Action row:** Icon-only 48dp touch targets with spoken labels — like, lyrics, share on the left; download, add to playlist, more on the right. No counts (we have no real numbers to show). Disabled actions drop to 35% alpha.
*   **Playback:** A 56dp play glyph at 65% white appears centered inside the album artwork only while playback is paused, with a transparent 72dp touch target and no filled button background. The glyph hides while playing; tapping the target toggles the shared player. The 2dp progress line with an 8dp white thumb stays at the bottom, with 16dp bottom spacing. Tapping anywhere on the page also toggles playback; double-tap likes; long-press opens `YouTubeSongMenu`.
*   **Chrome:** Top bar is just back, "Music Flow" and an overflow (Previous/Next for people who cannot swipe, Open player, Restore previous queue, feedback, Settings). Previous/Next are also TalkBack custom actions on the pager. A translucent status pill (`White 14%`, 24dp radius) reports loading, casting/Listen Together blocks and "playing elsewhere".
*   **Home entry:** `MusicFlowEntryCard` follows the card rule above — `surfaceVariant.copy(alpha = 0.3f)`, 24dp corners, flat — with an inverted (onSurface) circular icon.

## Ambient Mode Canvas

Ambient Mode may layer muted Canvas video artwork inside the existing album-art square. Keep the original square size, rounded clipping, and interaction surface unchanged; Canvas is a non-interactive visual layer above the normal album art and follows playback state. The existing glow background remains separate underneath the screen.

## Music Video

The now-playing screen may play the song's music video behind the player while the audio keeps playing. The picture is atmosphere, not a second player: it never carries sound and never takes the controls away from the song.

*   **Layer:** The video is a background layer of the player sheet — over the player background style, under the album art, the lyrics and the controls. It is cropped to fill (`VIDEO_SCALING_MODE_SCALE_TO_FIT_WITH_CROPPING`) and covered by a black scrim (45% in dark mode, 55% in light) so the title and the controls stay readable on top of it. It fades in with the sheet's own background alpha and is only composed while the sheet is open.
*   **Toggle:** A 42dp `FilledIconButton` in the player control row, sharing that row's `shareShape` corner, carrying the `ic_music_video` drawable (a note inside a video frame). Off is the row's `textButtonColor` on `iconButtonColor`; on is `primary` on `onPrimary`. While the video is being looked up the button shows the `CircularWavyProgressIndicator` in place of the icon.
*   **Sound:** The video is muted and never asks for audio focus — the track the listener chose is the sound. It is a second ExoPlayer, so the picture can stop with the screen while the music goes on.
*   **Sync:** The picture is pulled back into line with the song whenever it drifts more than 1.2s away. A music video out of sync with the song it belongs to is worse than no video at all.
*   **Fallback:** The album art stays underneath, so a song with no video, or a stream that fails to load, simply looks like the player always did.

