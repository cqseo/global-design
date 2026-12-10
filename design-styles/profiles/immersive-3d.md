# Immersive 3D
Status: authored web-design playbook; not a tested template or a complete art-history dossier. Related primary references checked 2026-12-10; implementation is our interpretation.

- Visual thesis: Spatial interaction serves the task.
- Suitable tasks: Spatial products, optional brand experience.
- Typography: Conventional accessible UI outside scene.
- Composition: Independent content/CTA, static poster, optional scene.
- Visual assets: Optimized original models, lighting, camera bounds.
- Avoid / constraint: No required WebGL; low-power fallback, reduced motion, cleanup.

## Implementation
Create project-specific semantic tokens. Prototype one hero plus the actual critical task using the above direction; do not copy a source identity. Keep semantic reading order, visible focus, accessible labels, contrast and responsive text. Compare against a different composition and document trade-offs.
## Acceptance
Check 320/390/768/1440 widths, 200% zoom, actual content, long localized labels, reduced motion, asset rights and the task completion path. Inspect rendered screenshots and record failure modes; no aesthetic score without evidence.
## Reference basis
Apple motion; MDN reduced motion
- Apple motion: https://developer.apple.com/design/human-interface-guidelines/motion
- MDN reduced motion: https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion
