// Evaluate as an expression in a permitted browser on the relevant page.
// No network, form submission, storage, cookies or input values.
(() => {
  const all = selector => Array.from(document.querySelectorAll(selector));
  const clean = value => (value || '').trim().replace(/\s+/g, ' ');
  function route(raw) {
    try {
      const url = new URL(raw, document.baseURI);
      if (!['http:', 'https:', 'file:', 'tel:', 'mailto:'].includes(url.protocol)) return null;
      const root = url.origin === location.origin ? '' : url.origin;
      const target = ['tel:', 'mailto:'].includes(url.protocol)
        ? url.protocol + url.pathname : root + url.pathname;
      const keys = [...url.searchParams.keys()].sort().map(encodeURIComponent);
      const anchor = /^#[\w.-]+$/.test(url.hash) ? url.hash : '';
      return target + (keys.length ? '?' + keys.join('&') : '') + anchor;
    } catch {
      return null;
    }
  }
  function formSignature(form) {
    const fields = Array.from(form.elements)
      .filter(el => el.name && !['fieldset', 'output'].includes(el.localName))
      .map(el => [el.name, el.type, !!el.required, !!el.disabled])
      .sort((a, b) => JSON.stringify(a).localeCompare(JSON.stringify(b)));
    return JSON.stringify([route(form.action), form.method, form.enctype, fields]);
  }
  function hasName(el) {
    return !!(clean(el.getAttribute('aria-label')) || clean(el.getAttribute('aria-labelledby')) ||
      clean(el.getAttribute('title')) || clean(el.innerText) || el.labels?.length ||
      clean(el.querySelector('img[alt]')?.alt));
  }
  const controls = all('a[href],button,input:not([type=hidden]),select,textarea,[role=button]')
    .filter(el => el.getClientRects().length && getComputedStyle(el).visibility !== 'hidden');
  const canonical = document.querySelector('link[rel~="canonical"]');
  return {
    version: 1, page: route(location.href), width: innerWidth,
    title: clean(document.title), lang: document.documentElement.lang,
    canonical: canonical ? route(canonical.href) : null,
    robots: clean(document.querySelector('meta[name="robots"]')?.content),
    links: [...new Set(all('a[href]').map(a => route(a.href)).filter(Boolean))].sort(),
    forms: Array.from(document.forms, formSignature).sort(),
    overflow: Math.max(0, document.documentElement.scrollWidth - innerWidth),
    unnamed: controls.filter(el => !hasName(el)).map(el => el.localName + (el.id ? '#' + el.id : ''))
  };
})()
