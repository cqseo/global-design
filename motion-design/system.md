# Motion design — functional and expressive
Source: [IBM Carbon motion](https://carbondesignsystem.com/guidelines/motion/overview/) read 2026-12-10. It distinguishes task-supporting subtle movement from occasional expressive moments.
## Defaults to test
- Feedback 100–160 ms: button press, hover, state confirmation.
- Component transition 160–240 ms: disclosure, popover, tab content.
- Narrative transition 300–500 ms: only meaningful page/hero change, no blocked CTA.
These are our proposed starting ranges, not Carbon's quoted values. Prefer transform/opacity, interruptible state, no repeated entry animation, and no automatic parallax for essential content. Respect prefers-reduced-motion and offer equivalent static state. Avoid scroll hijacking and excessive continuous motion; test touch, keyboard, low-power/mobile and layout stability.
Use CSS for simple motion, Motion for coordinated application states, GSAP or Three.js only when complexity justifies dependencies and after license/runtime review. Provide non-WebGL fallback. Record performance rather than claiming smoothness.
