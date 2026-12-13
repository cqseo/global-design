# Independent design review
Review after creative lead delivers rendered pages, not from code or a brief alone. Require screenshots at 390 and 1440, screenshots of at least one key flow, project DESIGN.md and observed errors. If evidence missing mark unknown. Do not assign inflated numeric score to unseen UI.
Review passes: (1) five-second comprehension — task, value, next action; (2) brand distinctiveness — could competitor replace logo; (3) typography/spacing and mobile hierarchy; (4) visual assets and factual claims; (5) states, keyboard, motion and performance; (6) conversion clarity and honest terms. Reference release-gate.md.
Each issue: ID, severity (blocker/major/minor), viewport, evidence, user consequence, fix, acceptance test, owner and status. Prioritize blockers over styling. Re-test after each fix and record new evidence. Do not introduce new branding, price or interaction direction without scope. 
Example: Lab 02 preview placed after export. Consequence: action before review. Fix DOM order, not CSS-only reversal. Regression test actual coordinates plus download bytes at six widths. This is a tested local correction, not third-party visual audit.

## Owner feedback loop
A failed aesthetic review is not remedied by adding more tests, documentation or effects. Inspect actual rendered evidence, identify concrete visual weaknesses, compare relevant high-quality benchmarks, revise art direction and obtain fresh review. Classify Lab 04 as a rejected visual reference / retained technical fixture. Follow visual-admission.md; no self-awarded visual approval.

## Test the middle independently

Hide the opening and ask whether the rest explains the product, gives credible evidence, and leads to a useful result. On a utility, test input and result before evaluating decoration. Compare the two actual studies with the same content. Record one observed trade-off and the practical difference in concept_review. Use the latest build and real end state in both viewports. A new adjective, a new image digest or a passed DOM assertion cannot substitute for this review.
