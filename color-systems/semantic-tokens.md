# Color system — semantic roles before hex codes
Reference: [IBM Carbon color](https://carbondesignsystem.com/guidelines/color/overview/) read 2026-12-10. Carbon separates color roles from theme values and uses neutral layering and a consistent action accent. Transfer the structure, not IBM's palette.
## Required roles
canvas, surface, surface-raised, text, text-muted, border, action, on-action, action-hover, focus, link, success, warning, danger, disabled. Separate chart colors from action/status colors. Use CSS custom properties; light and dark map to the same roles. Every interactive state has a non-color cue.
## Method
Choose palette based on brand and actual reference evidence; assign semantic roles; test text/surface and UI/background pairs, hover/focus/error and charts. WCAG AA target 4.5:1 ordinary text, 3:1 large text and relevant UI boundaries. Contrast for actual composited colors, not isolated swatches. No universal claim that a color increases conversion.
## Example only (not a prescribed brand)
Ink #202622 on paper #F8F6F1; primary action #245C47 with white text; muted text #565E58. Verify all actual rendered states; do not use color names as semantics.
