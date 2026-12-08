import { SITE_NAME, SITE_URL } from './site.js';
import { absoluteUrl } from './paths.js';

const escapeRegExp = (value) =>
  String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const escapeAttr = (value) =>
  String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

const setMeta = (html, attribute, key, content) => {
  if (!content) return html;
  const pattern = new RegExp(
    `<meta ${attribute}="${escapeRegExp(key)}" content="[\\s\\S]*?"\\s*\\/?>`
  );
  const tag = `<meta ${attribute}="${key}" content="${escapeAttr(content)}" />`;
  return pattern.test(html) ? html.replace(pattern, tag) : html.replace('</head>', `  ${tag}\n  </head>`);
};

const setLink = (html, rel, href) => {
  const pattern = new RegExp(
    `<link rel="${escapeRegExp(rel)}" href="[\\s\\S]*?"\\s*\\/?>`
  );
  const tag = `<link rel="${rel}" href="${escapeAttr(href)}" />`;
  return pattern.test(html)
    ? html.replace(pattern, tag)
    : html.replace('</head>', `  ${tag}\n  </head>`);
};

export const SHELL_STYLE = `<style id="seo-shell-style">
#root:empty{min-height:100vh;background:#e4e4e4}
#seo-fallback .seo-shell{font-family:system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;color:#111827;background:#e4e4e4;padding:16px;line-height:1.45;max-width:1100px;margin:0 auto}
#seo-fallback .seo-shell header{padding:8px 0;border-bottom:1px solid #9ca3af;margin-bottom:12px}
#seo-fallback .seo-shell header a{font-weight:800;text-transform:uppercase;letter-spacing:.12em;color:#0e0e0e;text-decoration:none}
#seo-fallback .seo-shell h1{font-size:clamp(1.6rem,3vw,2.3rem);line-height:1.05;margin:.4rem 0 .6rem}
#seo-fallback .seo-shell h2{font-size:1.05rem;margin:1rem 0 .4rem;text-transform:uppercase;letter-spacing:.06em}
#seo-fallback .seo-shell ul{padding-left:1.1rem;margin:.4rem 0}
#seo-fallback .seo-shell li{margin:.25rem 0}
#seo-fallback .seo-shell a{color:#1d4ed8}
#seo-fallback .seo-shell dl{display:grid;grid-template-columns:max-content 1fr;gap:.25rem 1rem;margin:.8rem 0}
#seo-fallback .seo-shell dt{font-weight:700;color:#374151}
#seo-fallback .seo-shell dd{margin:0}
#seo-fallback .seo-shell img{max-width:240px;height:auto}
#seo-fallback .seo-shell footer{margin-top:20px;padding-top:12px;border-top:1px solid #9ca3af;font-size:.9rem}
</style>`;

// Keep catalog text from terminating the JSON-LD script element in HTML.
const serializeJsonLd = (data) =>
  JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');

const jsonLdTag = (entry, index) => {
  const id = entry.id || `jsonld-${index}`;
  return `<script type="application/ld+json" id="${escapeAttr(id)}">${serializeJsonLd(
    entry.data
  )}</script>`;
};

const imagePreloadTag = ({ href, media, type, imagesrcset, imagesizes }) =>
  `<link rel="preload" as="image" href="${escapeAttr(href)}"${
    type ? ` type="${escapeAttr(type)}"` : ''
  }${imagesrcset ? ` imagesrcset="${escapeAttr(imagesrcset)}"` : ''}${
    imagesizes ? ` imagesizes="${escapeAttr(imagesizes)}"` : ''
  } fetchpriority="high"${media ? ` media="${escapeAttr(media)}"` : ''} />`;

export const applyDocumentMeta = (template, meta, options = {}) => {
  if (typeof template !== 'string' || !template.includes('</head>')) {
    throw new Error('El HTML base no contiene </head>');
  }

  const canonical = absoluteUrl(meta.canonicalPath || '/', SITE_URL);
  const image = meta.image?.startsWith('http')
    ? meta.image
    : `${SITE_URL}${meta.image || '/logotipo_tiny.webp'}`;

  let html = template;

  html = html.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeAttr(meta.title)}</title>`
  );
  html = html.replace(
    /<meta name="description" content="[\s\S]*?"\s*\/?>/,
    `<meta name="description" content="${escapeAttr(meta.description)}" />`
  );
  html = html.replace(
    /<meta name="robots" content="[\s\S]*?"\s*\/?>/,
    `<meta name="robots" content="${escapeAttr(meta.robots || 'index, follow')}" />`
  );
  html = setLink(html, 'canonical', canonical);

  html = setMeta(html, 'property', 'og:type', meta.type || 'website');
  html = setMeta(html, 'property', 'og:url', canonical);
  html = setMeta(html, 'property', 'og:title', meta.title);
  html = setMeta(html, 'property', 'og:description', meta.description);
  html = setMeta(html, 'property', 'og:image', image);
  html = setMeta(html, 'property', 'og:image:alt', meta.imageAlt || SITE_NAME);
  html = setMeta(html, 'property', 'og:site_name', SITE_NAME);
  html = setMeta(html, 'property', 'og:locale', 'es_AR');

  html = setMeta(html, 'name', 'twitter:card', meta.twitterCard || 'summary');
  html = setMeta(html, 'name', 'twitter:url', canonical);
  html = setMeta(html, 'name', 'twitter:title', meta.title);
  html = setMeta(html, 'name', 'twitter:description', meta.description);
  html = setMeta(html, 'name', 'twitter:image', image);
  html = setMeta(html, 'name', 'twitter:image:alt', meta.imageAlt || SITE_NAME);

  html = html.replace('<html lang="es">', '<html lang="es-AR">');

  const jsonLd = (options.jsonLd || [])
    .filter((entry) => entry && entry.data)
    .map(jsonLdTag)
    .join('\n');
  const imagePreloads = (options.preloadImages || [])
    .filter((entry) => entry && typeof entry.href === 'string' && entry.href.startsWith('/'))
    .map(imagePreloadTag)
    .join('\n');

  html = html.replace(
    '</head>',
    `${imagePreloads ? `    ${imagePreloads}\n` : ''}${SHELL_STYLE}\n${jsonLd ? `    ${jsonLd}\n` : ''}  </head>`
  );

  if (options.bodyHtml) {
    html = html.replace(
      /<div id="root"><\/div>/,
      `<div id="root"></div><noscript id="seo-fallback">${options.bodyHtml}</noscript>`
    );
  }

  return html;
};
