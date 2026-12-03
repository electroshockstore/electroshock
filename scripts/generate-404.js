import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const ROBOTS_PATTERN = /<meta name="robots" content="[^"]*"\s*\/?>/;

export const REDIRECT_SCRIPT = `    <script type="text/javascript">
      (function (location) {
        try {
          var clear = function (value) {
            return value.replace(/[\\u0000-\\u001f\\u007f]/g, '');
          };
          var pathname = clear(location.pathname);
          var isSameOriginPath = pathname.charAt(0) === '/' &&
            pathname.charAt(1) !== '/' &&
            pathname.charAt(1) !== '\\\\';
          if (!isSameOriginPath || pathname.length <= 1) return;
          var search = location.search ? clear(location.search).replace(/&/g, '~and~') : '';
          var hash = clear(location.hash);
          location.replace(
            location.protocol + '//' + location.host + '/?/' +
            pathname.slice(1).replace(/&/g, '~and~') + search + hash
          );
        } catch (error) {
          // A crafted URL must never break the 404 fallback.
        }
      }(window.location));
    </script>`;

export const build404Html = (indexHtml) => {
  if (typeof indexHtml !== 'string' || !indexHtml.includes('</head>')) {
    throw new Error('No se puede generar 404.html: index.html no contiene </head>');
  }

  if (!ROBOTS_PATTERN.test(indexHtml)) {
    throw new Error('No se puede generar 404.html: index.html no declara <meta name="robots">');
  }

  return indexHtml
    .replace('</head>', `${REDIRECT_SCRIPT}\n  </head>`)
    .replace(ROBOTS_PATTERN, '<meta name="robots" content="noindex, follow" />');
};

const main = () => {
  const distIndexPath = path.join(process.cwd(), 'dist', 'index.html');
  const dist404Path = path.join(process.cwd(), 'dist', '404.html');

  try {
    const indexHtml = fs.readFileSync(distIndexPath, 'utf8');
    fs.writeFileSync(dist404Path, build404Html(indexHtml));
    console.log('404.html generado correctamente con assets compilados');
  } catch (error) {
    console.error(`Error generando 404.html: ${error.message}`);
    process.exit(1);
  }
};

const entryPath = process.argv[1] ? path.resolve(process.argv[1]) : '';
const modulePath = path.resolve(fileURLToPath(import.meta.url));

if (entryPath === modulePath) {
  main();
}
