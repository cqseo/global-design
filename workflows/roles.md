# Role and knowledge routing
The host agent executes applicable responsibilities sequentially or delegates when the environment actually supports it. No fictitious multi-agent execution.

| Responsibility | Trigger | Read selectively |
|---|---|---|
| Product / UX | all design | design-psychology/heuristics.md; industry-research/profiles.tsv |
| Industry research | all | industry-research/playbook.md; matching group; benchmark-websites/README.md |
| Local research | non-default locale or specific market | cultural-aesthetics/guide.md; locale-index.tsv; typography/localization.md |
| Brand and art direction | new/redesign | art-direction/brief.md; brand-identity/system.md; design-styles/selection-matrix.md |
| Lead design | all new/redesign | skills/pinned-design-sources.json; skill-use-evidence.md; actual selected source |
| Layout and type | visible page | hero-library/briefs.md; typography/type-systems.md; typography/font-licensing.md |
| Photography and visual assets | imagery relevant | visual-assets/photography-brief.md; visual-assets/guide.md |
| UI and frontend | implementation | component-library/state-matrix.md; design-engineering/adaptive-layout.md; handoff.md |
| Conversion | marketing or checkout | conversion-patterns/catalog.md; task-specific verified offer |
| Data/result design | dashboards/tests | data-visualization/guide.md; result-design/playbook.md; share-design/playbook.md |
| Motion and 3D | meaningful motion task | motion-design/system.md; creative-coding/guide.md; static fallback |
| Visual critic | actual rendered page | quality-assurance/design-critic.md; visual-admission.md; actual critique playbook |
| Release QA | all implementations | quality-assurance/release-gate.md; audit.py where supported |

Palette and type atlases are optional candidates, not universal choices. Do not force each site into a standard style. Actual brand, product, user context and truthful content override arbitrary aesthetic defaults. The routed lead in engine/check.mjs is deterministic by mode: upgrade frontend-design unless Hallmark named; new Hallmark unless frontend-design requested. To choose frontend-design on new work record requested_skill=frontend-design as deliberate selection in the manifest. A skill label is not source use.
