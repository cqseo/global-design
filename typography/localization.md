# Typography and locale engineering
Define display, section heading, body, label, numeric, caption and code roles. Use a restrained type scale tied to hierarchy; test readability, contrast, clipping, fallback and actual font license. Prefer semantic elements over heading-shaped divs; use relative units and flexible layout. Do not pick a font based solely on its appearance in English.
- Latin: test diacritics and Finnish/Swedish names (ä, ö, å); sample long German compounds and French accents.
- Chinese: test Traditional and Simplified glyphs separately; avoid faux bold and arbitrary spacing; preserve language-specific text and titles.
- Japanese/Korean: verify glyph coverage, line breaking and local punctuation using native examples; no assumption that the two scripts share requirements.
- Arabic/Hebrew: use logical source order, dir/lang and logical CSS properties; test mixed numbers and Latin names. Source inspected 2026-12-10: https://www.w3.org/International/questions/qa-visual-vs-logical .
- Numeric data: tabular numerals where comparisons benefit; use Intl formatters for dates, currency and units. Never use IP as the sole locale preference.
Acceptance: 320–1440 viewport, 200% zoom, long strings, missing webfont, RTL where supported, keyboard navigation, heading hierarchy. No invisible essential text while font loads. Locale-specific typographic decisions require native-language validation.
