# Design system: "Daylight bench"

Built with the premium-web-design skill. Every size, colour and timing in
`src/app/globals.css` comes from the tokens written there.

## Study notes
- apple.com product pages: one short headline per section, huge real
  product imagery, light canvas, a single action per screen, alternating
  text and image modules, footnote-level small print.
- high-end-visual-design guide (taste-skill): generous section padding,
  floating (not edge-to-edge) navigation, nested "double-bezel" frames for
  media, light-stroke icons, custom easing, no harsh shadows.
- frontend-design guide: spend boldness in one place, no all-caps eyebrows,
  no mono data labels, no numbered markers unless the content is a sequence,
  one orchestrated motion moment instead of effects everywhere.
- Earlier rejected rounds used a warm serif/copper look and a black/lime
  look. This one avoids both.

## Choices
- Canvas: light (#fbfbfd) with a soft alt panel (#f2f2f5). One black
  section (How I work) for contrast. Never more than two backgrounds in a row.
- Ink: #1d1d1f, secondary #5f6168 (5.9:1 on canvas).
- Accent: signal blue #2a52f5 (5.6:1 on canvas) for actions and links only;
  #86a2ff on black.
- Type: Instrument Sans for everything. Headlines 600 weight, tight tracking.
- Media: every photo sits in a double-bezel frame (outer tinted shell, inner
  rounded image) at a fixed ratio, cropped with object-fit: cover.
- Motion: the hero photo opens up as you scroll (CSS scroll timeline), the
  How I work section pins and swaps its picture per step, and tiles fade in
  once. All of it switches off under reduced motion.
- Placeholders: anything without a real photo shows a plain labelled panel
  (class `ph`) instead of an invented image.
