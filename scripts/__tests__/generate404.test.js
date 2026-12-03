import { describe, it, expect } from 'vitest';
import { build404Html, REDIRECT_SCRIPT } from '../generate-404.js';

const redirectCode = REDIRECT_SCRIPT
  .replace('<script type="text/javascript">', '')
  .replace('</script>', '');

const runRedirect = (location) => {
  const calls = [];
  new Function('window', redirectCode)({
    location: { ...location, replace: (url) => calls.push(url) },
  });
  return calls;
};

const siteLocation = (overrides) => ({
  protocol: 'https:',
  host: 'electroshock.com.ar',
  pathname: '/',
  search: '',
  hash: '',
  ...overrides,
});

const indexHtml = `<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="robots" content="index, follow, max-image-preview:large" />
  </head>
  <body>
    <div id="root"></div>
    <div id="portal-root"></div>
  </body>
</html>`;

describe('build404Html', () => {
  it('marca la pagina como noindex, follow', () => {
    const output = build404Html(indexHtml);

    expect(output).toContain('<meta name="robots" content="noindex, follow" />');
    expect(output).not.toContain('content="index, follow, max-image-preview:large"');
  });

  it('no emite el redirect sin guard (pathSegmentsToKeep)', () => {
    expect(build404Html(indexHtml)).not.toContain('pathSegmentsToKeep');
  });

  it('emite un redirect que sanitiza caracteres de control y valida el origen', () => {
    const output = build404Html(indexHtml);

    expect(output).toContain('isSameOriginPath');
    expect(output).toContain('[\\u0000-\\u001f\\u007f]');
    expect(output).toContain('catch (error)');
  });

  it('conserva el contenido compilado de index.html sin duplicar head', () => {
    const output = build404Html(indexHtml);

    expect(output).toContain('<div id="root"></div>');
    expect(output).toContain('<div id="portal-root"></div>');
    expect(output.split('</head>')).toHaveLength(2);
  });

  it('falla ruidosamente si el html no tiene head', () => {
    expect(() => build404Html('<html></html>')).toThrow(/<\/head>/);
  });
});

describe('redirect de 404 (script emitido)', () => {
  it('restaura la ruta en el parametro ?/ con query y hash codificados', () => {
    const calls = runRedirect(
      siteLocation({ pathname: '/categoria/gpus', search: '?page=2&sort=asc', hash: '#top' })
    );

    expect(calls).toEqual([
      'https://electroshock.com.ar/?/categoria/gpus?page=2~and~sort=asc#top',
    ]);
  });

  it('no redirige desde la raiz', () => {
    expect(runRedirect(siteLocation())).toEqual([]);
  });

  it('no redirige a destinos que no son ruta del mismo origen', () => {
    expect(runRedirect(siteLocation({ pathname: '//evil.com/phish' }))).toEqual([]);
    expect(runRedirect(siteLocation({ pathname: '/\\evil.com' }))).toEqual([]);
  });

  it('elimina caracteres de control de la ruta antes de redirigir', () => {
    const calls = runRedirect(siteLocation({ pathname: '/prod\u0001ucto\u007f' }));

    expect(calls).toEqual(['https://electroshock.com.ar/?/producto']);
  });
});
