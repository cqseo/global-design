# Daily utility experiment 01
Original dependency-free HTML/CSS/JS fixture; intentionally a small experiment, not a real calendar or an approved production template. One fixed sample entry, no live dataset, no third-party assets. The design tests editorial typography, a restrained palette, split hero and responsive form. 
Run from repo root after installing Python Playwright and its Chromium using official instructions: 
```sh
python quality-assurance/audit.py experiments/daily-utility/index.html --fixture --out audit-output
```
For system Chromium append --chromium /path/to/chromium. For a public site pass the actual URL and omit --fixture (read-only navigation and screenshots). Do not run on private or paid pages without permission; no auth or transactions. Keep generated screenshots local unless permission to publish them.
## Test evidence (2026-12-10)
Chromium 144.0.7559.96; Python Playwright; 320, 375, 390, 768, 1024, 1440 widths, 900 height, reduced motion. Direct file:// navigation failed due to browser policy; using the local original fixture via page.set_content succeeded. All six widths: no horizontal overflow, no page errors; positive and unknown-name sample results passed (12 checks). Full screenshots captured locally, 390 screenshot manually inspected. External URL DNS unavailable; public-site mode not end-to-end tested. No assertion of full accessibility, performance or production readiness. 
Critique: on 390 px introductory copy precedes the answer; for a real daily-intent product, move answer before marketing copy and reduce explanatory height. Use localized text and licensed data; add date navigation, real validation and keyboard/zoom testing before release.
