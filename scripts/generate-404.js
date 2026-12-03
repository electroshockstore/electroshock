import fs from 'fs';
import path from 'path';

const distIndexPath = path.join(process.cwd(), 'dist', 'index.html');
const dist404Path = path.join(process.cwd(), 'dist', '404.html');

try {
  const indexContent = fs.readFileSync(distIndexPath, 'utf8');

  const redirectScript = `
    <script type="text/javascript">
      var pathSegmentsToKeep = 0;
      var l = window.location;
      l.replace(
        l.protocol + '//' + l.hostname + (l.port ? ':' + l.port : '') +
        l.pathname.split('/').slice(0, 1 + pathSegmentsToKeep).join('/') + '/?/' +
        l.pathname.slice(1).split('/').slice(pathSegmentsToKeep).join('/').replace(/&/g, '~and~') +
        (l.search ? '&' + l.search.slice(1).replace(/&/g, '~and~') : '') +
        l.hash
      );
    </script>`;

  const content404 = indexContent
    .replace('</head>', `${redirectScript}\n  </head>`)
    .replace(
      /<meta name="robots" content="[^"]*"\s*\/?>/,
      '<meta name="robots" content="noindex, follow" />'
    );

  fs.writeFileSync(dist404Path, content404);

  console.log('404.html generado correctamente con assets compilados');
} catch (error) {
  console.error('Error generando 404.html:', error);
  process.exit(1);
}
