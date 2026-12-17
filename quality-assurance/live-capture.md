# Real-browser evidence collection
Run in a permitted network-enabled environment with Node, Puppeteer and a compatible browser. Use a project-local ignored output directory. No additional install or paid service is implied. 
```sh
node quality-assurance/live-capture.mjs https://example.com/ .global-design-runs/site
```
The script records viewport/full-page screenshot hashes, HTTP, final URL, rendered heading style, image and video readiness, stylesheet paths and request failures. It deliberately does not click consent, log in, submit anything, or publish. Set GD_CHROME_PATH only to an already-authorized browser path. If launch is blocked, use a permitted environment, not security bypasses. 
Inspect images at full size and log time, device/viewport, visible content, obscured region and known limits. A screenshot with a consent overlay, unloaded hero, skeleton or redirect is partial. Capture an explicit optional consent-rejected state only when justified and without changing the site; retain initial state separately. Do not automatically reject the site's aesthetics for temporary loading. Public live and draft/backend render must have distinct evidence labels; compare live CSS asset paths/versions and computed styles before attributing differences. Keep screenshots private unless authorized; public research record uses source URLs, observations and logical filenames. 
Validation: prior ad hoc Puppeteer capture performed on actual sites on 2026-12-11, screenshots manually inspected. This generalized CLI implementation is newly authored; exact file has not yet been run. Existing browser and Node already present in authorized environment; no installation.

Use a fresh output directory for each capture. Reusing a directory can overwrite evidence. To turn report.json and the four PNGs into a local review, follow [the audit workflow](../workflows/audit.md).
