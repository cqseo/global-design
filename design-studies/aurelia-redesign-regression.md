# Commercial regression A01 — Aurelia Spa & Wellness
Target: https://aureliawellnessspa.com/ (public). 2026-12-11. Evidence: authenticated read-only inspection of public homepage HTML and its linked aurelia-unified-design.css, 573 lines, via WordPress connector. No private data, photos, credentials or copied full source included. No live modification. No screenshot or visual score; this is a source-level audit, not an E3 visual study.
## Observed failure signals
| Evidence | Why it matters | Design correction to test |
|---|---|---|
| CSS header comments mention Hallmark and self-critique | label/score alone proves neither actual run nor visual quality | record exact source, scope, command and rendered findings |
| Home hero grid .94fr/1.06fr, 570–690px min-height; display heading 10.5ch, isolated emphasized harmony | common split/word-accent pattern; likely weak distinction if unsupported by brand | compare full image-led hospitality with task-led service visual |
| CSS variables combine cream, charcoal, olive, brass; display serif | plausible palette but not unique by itself | derive colors and materials from approved actual brand/interior rather than generic luxury |
| Four service cards: body massage oil/linen, head spa amber bottles/towels, facial products | still lifes communicate atmosphere but not actual services | use relevant process, equipment or client-authorized treatment imagery |
| Foot spa and Head Spa feature use same 1544×473 embedded rendering | different treatments lack distinct imagery | use service-specific images; label renderings |
| Hero figcaption present in HTML but display:none via CSS | visible disclosure lost for design rendering | preserve honest visible caption; use actual photographs if available |
| Service cards crop portrait and panoramic sources to 1.27:1; inner pages use uniform split template | risk of lost subject and repeated rhythm | inspect crops at actual widths; vary composition by page job |
| Home contains several inline image data URIs | separate cache and asset management harder | prefer approved optimized standalone assets; measure impact before claims |
## Important upstream scope discovery
Pinned Hallmark source (04977e15f3dfd6ee4b74c887dac3eb52665d6c92) says existing design requires explicit Hallmark naming. It prohibits eyebrows and middle-dot metadata in its floor; current homepage has an eyebrow and a middle-dot string despite stamp. Do not assert the builder ran its checker. The appropriate default for a generic visual upgrade is frontend-design (c82f95bc9d46711013adb11f692bcd915f559ce0), which emphasizes actual subject and flags isolated headline accents. Impeccable source was inspected at c2ee059a29162cfa2c77369fc0e4e7c484ef5a57; its launcher/references were not executed.
## Proposed design test
Use the same verified service facts and Book Now destination for two compositions: (A) architecture-led with broad real/clearly labeled interior imagery and short treatment directory; (B) treatment-led with a relevant care image, direct service navigation and location atmosphere further down. Capture actual reference websites (Aman, Six Senses, Woodhouse, Royal Day Spa, Wixom Spa are candidate URLs, not new visual observations). Select only after evidence and actual image review. Preserve all existing service routes and booking links; verify real booking flow, no test booking submission. User has rejected current aesthetic; no new design accepted.
[Run example](../examples/aurelia-audit.json) remains blocked at research. This case is not proof that any particular aesthetic style is inherently bad.


## Follow-up live evidence (2026-12-11)
See [actual public rendering review](aurelia-live-visual-review.md). Earlier split-hero and hidden-caption findings describe the previously inspected CSS, not the public appearance; live screenshots show full overlay hero and visible caption. Do not infer exact cause of divergence without verifying deployed version. The earlier service-image mismatch is confirmed in the full desktop capture. No full E3 audit or visual approval.