# Release gate
Score 100: brand 15; visual coherence 15; type 10; layout 10; assets 10; task UX 10; locale fit 10; conversion clarity 10; mobile 5; motion/interaction 5. Each dimension needs evidence, not intuition. Use 0/half/full or documented intermediate points. Unknown = not scored; do not report a total as if verified. Target >=90 with all mandatory gates passing.
## Mandatory gates
- No horizontal overflow or cropped essential controls at 320, 375, 390, 768, 1024, 1440 CSS px; inspect representative pages at 200% zoom. Use actual browser screenshots.
- Critical tasks: nav, language switching (retain equivalent route), forms, checkout/booking/contact, loading/error/success, back navigation. Sandbox payments; do not charge real users for QA.
- Keyboard reachable, visible focus, logical order, labels and error associations; test screen reader basics. WCAG 2.2 AA target: normal text contrast 4.5:1, large 3:1, non-text UI 3:1 where required; verify exceptions and target size.
- Respect reduced motion, no scroll hijack, no critical content gated by animation; media fallback.
- Real copy, licensed imagery, no fabricated testimonials, scarcity or metrics; transparent total price, subscription terms and cancellation.
- Preserve routes, analytics, canonical/hreflang, robots, sitemap, booking links and integrations as scoped. Validate local dates, currency, names, text wrapping, RTL if required.
- Performance target (field p75 where available): LCP <=2.5s, INP <=200ms, CLS <=0.1. Lab tests are diagnostic, not field proof.
- Report screenshot paths, browser/version, tests, observed failures, score evidence and fixes. No claim of compliance based on automation alone.
Sources: https://www.w3.org/TR/WCAG22/ ; https://web.dev/articles/vitals ; https://vercel.com/design/guidelines

## Separate visual admission (mandatory for design references)
Apply [visual-admission.md](visual-admission.md) before claiming premium/professional visual quality. Functional test results cannot override visual rejection. Technical fixtures remain separate from design candidates and approved references. If actual visual benchmark evidence is unavailable, state that gap and do not approve. A user rejection blocks visual admission regardless of test results.
