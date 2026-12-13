# Design engineering handoff
1. Store DESIGN.md and semantic tokens per project, not global theme defaults. Separate primitives, semantic roles, component values.
2. Build a complete representative task at two widths. Include the middle and ending on long pages and test recovery on tools and forms. Reuse accessible behavior; vary expressive composition according to art direction.
3. Create component state matrix: default, hover, focus, disabled, loading, empty, error, success, long text, RTL when relevant.
4. Capture desktop/mobile screenshots, compare against brief, evaluate with independent reviewer; never score unseen screenshots.
5. Maintain image/asset manifest; test network throttling, reduced motion, font failure, keyboard navigation, routes and conversion integrations.
6. For WordPress/Elementor use isolated namespace, no global resets, mobile video playsinline, preserve existing header/footer, assets and booking. For app frameworks use project architecture and existing tokens, no unrelated migration.
7. Commit implementation and QA evidence separately; do not deploy until user scope permits and release gate passes.

For each core state identify the question, subject, visible action and outcome, asset source, implementation method, mobile fallback and observable check. Preserve a plain path for keyboard and reduced-motion users. Test actual downloaded bytes or downstream state. Include a preview link, limitations and rollback. See [the implementation guide](../workflows/design-to-code.md).
