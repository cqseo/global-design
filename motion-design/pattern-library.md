# Motion pattern library — initial engineering briefs
Sources reviewed 2026-12-10: https://web.dev/articles/animations-guide ; https://developer.mozilla.org/en-US/docs/Web/API/Web_Animations_API ; https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/%40media/prefers-reduced-motion ; https://developer.chrome.com/docs/modern-web-guidance/guides/ui-behaviors/scroll-entry-exit-effects .
Prefer transform/opacity when suitable, profile actual rendering costs. Reduced motion is an alternate experience, not removal of necessary feedback. All durations below are starting proposals, not source-prescribed universal constants.
| ID | Pattern | Trigger and intent | Starting motion | Reduced motion and gate |
|---|---|---|---|---|
| M001 | Button feedback | deliberate press | 100ms scale/opacity | instant state; never delay response |
| M002 | Focus highlight | keyboard focus | no motion required | persistent visible outline |
| M003 | Disclosure | expand/collapse | 160ms optional fade | instant; announce expanded state |
| M004 | Dialog entrance | explicit open | 180ms subtle opacity | instant; focus entry/return |
| M005 | Selected tab | explicit switch | 160ms indicator movement | instant indicator, accessible panel |
| M006 | Form validation | submit/change | brief emphasis, not shake | clear text error, preserve input |
| M007 | Success feedback | server-confirmed success | 200ms mark appearance | text status immediately |
| M008 | Pricing switch | explicit billing choice | instant value or 120ms fade | total and period always visible |
| M009 | SVG signature | optional replay | 600–900ms finite geometry | static illustration; Lab 04 |
| M010 | Chart reveal | explicit report view | 250ms opacity | complete values and text visible |
| M011 | Section entry | viewport intersection | 200ms optional accent | never hide primary content |
| M012 | Gallery change | user selects photo | 200ms crossfade | immediate; captions retained |
| M013 | Canvas ambient | explicitly enabled | requestAnimationFrame | static poster; pause hidden/offscreen |
| M014 | WebGL scene | spatial task | user-controlled camera | equivalent non-WebGL workflow |
| M015 | Route transition | navigational continuity | 150–250ms | immediate navigation, focus/title update |
| M016 | Drag preview | explicit pointer gesture | direct position | keyboard/touch alternative |
| M017 | Loading | actual pending work | restrained indicator | static text, no fake progress |
| M018 | Share preview | user edits artifact | immediate update | export matches preview |
Only Lab 04 replay, pricing, disclosure and dialog functional behaviors tested locally. Remaining briefs unimplemented. Test slow devices, battery, keyboard, zoom, screen reader, interruptions and reduced motion; never force animation or hide core task.