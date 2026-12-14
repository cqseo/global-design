# Art direction through implementation

## Select references by task

Use the [section reference guide](../resources/section-references.md) when choosing design references. For a weak middle or ending, inspect the transition from proof to action and the destination after the click. Preserve the approved opening. Compare two versions of the affected area at equal content and width. Use a gallery to locate original sites, then assess those sites directly. Keep partial evidence separate from the three observed references.

## Choose what to design

Write the visitor's decision in ordinary words. List the actual evidence available, e.g. a sample result, a product surface, a technical constraint, a map of locations, an existing comparison. Locate the place where uncertainty is greatest. Only after this, choose the focal object, scale, typography, interaction and cost.

Prepare two visual studies at that point using identical facts, task and screen size. Keep each small. Vary a real choice, such as the first action, the main object or the reading order. Give the reason to select one, the cost, and what would reverse the choice. A text-only description is insufficient for approval. If allowed to implement, proceed with the recommendation while keeping the alternative accessible for review.

## Build the most uncertain path before duplicating components

| Context | What to prototype | Minimum recorded states at 1440 and 390 | A reason to change direction |
| --- | --- | --- | --- |
| brand | identity, evidence for a promise, exit and what follows | opening, proof, closing, action | swapping in a competitor's logo leaves every section plausible |
| utility | real input, usable result, invalid input, corrected attempt | input, result, error, recovery | a motivated visitor has to scroll past promotion to act |
| b2b | find the exact product, confirm a specification, prepare a quote, handle failure | catalog, spec, inquiry, error, recovery | the product disappears when returning or entering the form |

Extend the minimum with `extra_states` for a project-specific action, interior page or final artifact. Use the same key in the module, capture and test. Do not stretch a one-screen tool into a marketing page. For long pages, zoom out to compare the sequence and adjacent rhythms. Hide the opening and check if what remains still explains the offer and how to proceed.

## Connect visual treatment to behavior

Use a short module record only for consequential moments. Identify what must be seen, what input changes the state, what updates in the DOM, what the visitor can do next, what fails, and how to verify the result.

- Select the least costly medium that communicates the subject. Use actual screenshots inside replaceable frames. Use verified photographs for product claims. Use illustrated or generated scenes for atmosphere with appropriate labeling. Preserve important areas in both crops. Document rights, loading cost, alt text and substitutes.
- Draw data and diagrams from the underlying values. Preserve missing values. Keep selectable text and keyboard controls. Do not bake numbers into decorative imagery.
- Where depth matters, try a physical model or a few rendered states with accessible controls. Use real-time 3D only for a spatial task. Define the fallback before loading large assets. Motion must communicate an action, progression or spatial relationship.
- Bind the primary action to a real consequence. Verify exported bytes or saved state. If the system is unavailable, provide a local draft and name the unconnected step. Do not fake submission success.
- Compare at full size. Check font fallback, spacing, thumb access, crop, opacity, legibility and states. Compare without effects. Remove features that lengthen the job without explaining anything.

## Learn from feedback

Shortlist the exact decision, relevant page, viewport, original evidence, what changed, and when the opposite choice is better. Record explicit owner feedback with revision and scope. “比之前好点” is a relative preference. Do not promote it to approval. Preserve rejected versions as negative evidence. Carry forward a preference only when confirmed for that scope. Keep private comparisons out of public Git history.

## Runnable engineering studies

The [workbench](../experiments/workbench/README.md) illustrates direct upload vs inspecting an example, shopping by shape vs shopping by use, and audit-only output. It deliberately uses fictional packaging and an internal bead palette. Use its test strategy across projects, never its visual recipe by default.
