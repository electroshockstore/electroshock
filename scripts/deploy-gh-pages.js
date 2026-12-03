import { execFileSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const WORKTREE = path.join(ROOT, '.gh-pages-deploy');

const REQUIRED_BUILT_PATHS = [
  'index.html',
  '404.html',
  'sitemap.xml',
  'robots.txt',
  'sw.js',
  'data/featured-products.json',
  'data/search-index.json',
  'fitapp360/legal/index.html',
  'fitapp360/legal/eliminar-cuenta.html',
  'fitapp360/legal/politica-de-privacidad.html',
];

const KILL_SWITCH_MARKER = 'electroshock-kill-switch';

const EXPECTED_BRANCH = 'main';

function git(args, opts = {}) {
  console.log(`  > git ${args.join(' ')}`);
  return execFileSync('git', args, { cwd: ROOT, stdio: 'pipe', ...opts }).toString().trim();
}

function gitInWorktree(args) {
  console.log(`  > git ${args.join(' ')}`);
  return execFileSync('git', args, { cwd: WORKTREE, stdio: 'pipe' }).toString().trim();
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

function getAllFiles(dir, base = dir) {
  const result = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      result.push(...getAllFiles(full, base));
    } else {
      result.push(path.relative(base, full).replace(/\\/g, '/'));
    }
  }
  return result;
}

// execFileSync sin shell: los nombres de archivo nunca pasan por el parser
// de comandos, asi que caracteres especiales y espacios son inertes.
function gitAddInBatches(files, batchSize = 50) {
  for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize);
    execFileSync('git', ['add', '--', ...batch], { cwd: WORKTREE, stdio: 'pipe' });
  }
}

function assertDeployGuards() {
  const errors = [];

  const allowAnyBranch = process.env.DEPLOY_ALLOW_BRANCH === '1';
  const branch = git(['rev-parse', '--abbrev-ref', 'HEAD']);
  if (!allowAnyBranch && branch !== EXPECTED_BRANCH) {
    errors.push(
      `Estas en la rama "${branch}", no en "${EXPECTED_BRANCH}".\n` +
      `   El deploy debe correr desde ${EXPECTED_BRANCH} actualizado.\n` +
      `   Usa DEPLOY_ALLOW_BRANCH=1 solo si sabes exactamente lo que haces.`
    );
  }

  try {
    git(['fetch', 'origin', EXPECTED_BRANCH, '--quiet']);
    const behind = Number(git(['rev-list', '--count', `HEAD..origin/${EXPECTED_BRANCH}`]));
    if (behind > 0) {
      errors.push(
        `HEAD esta ${behind} commit(s) atras de origin/${EXPECTED_BRANCH}.\n` +
        `   Corre: git pull origin ${EXPECTED_BRANCH}`
      );
    }
  } catch (err) {
    errors.push(`No se pudo verificar origin/${EXPECTED_BRANCH}: ${err.message}`);
  }

  const missing = REQUIRED_BUILT_PATHS.filter(
    (rel) => !fs.existsSync(path.join(DIST, rel))
  );
  if (missing.length > 0) {
    errors.push(
      `Faltan archivos en dist/ que el deploy BORRARIA de gh-pages:\n` +
      missing.map((rel) => `   - ${rel}`).join('\n') +
      `\n   Revisa que public/ los tenga y volve a construir.`
    );
  }

  const swPath = path.join(DIST, 'sw.js');
  if (fs.existsSync(swPath)) {
    const swSource = fs.readFileSync(swPath, 'utf8');
    if (!swSource.includes(KILL_SWITCH_MARKER)) {
      errors.push(
        `dist/sw.js no es el kill-switch esperado.\n` +
        `   Debe contener el marcador "${KILL_SWITCH_MARKER}" y no cachear nada.\n` +
        `   Revisa public/sw.js antes de publicar.`
      );
    }
    const swCode = swSource
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/(^|[^:])\/\/.*$/gm, '$1');
    if (/precacheAndRoute\s*\(|createHandlerBoundToURL\s*\(|importScripts\s*\(|addEventListener\s*\(\s*['"]fetch['"]|caches\.open\s*\(/.test(swCode)) {
      errors.push(
        `dist/sw.js contiene logica de cache o precache.\n` +
        `   Un SW que precachea index.html deja a cada cliente congelado en su deploy.\n` +
        `   No publiques un service worker de precache en este sitio.`
      );
    }
  }

  if (errors.length > 0) {
    console.error('\n⛔ Deploy abortado: guardas de seguridad\n');
    for (const error of errors) console.error(` - ${error}\n`);
    console.error('No se modifico nada en gh-pages.\n');
    process.exit(1);
  }

  console.log('🛡️  Guardas OK (rama, sincronizacion y rutas obligatorias)');
}

async function main() {
  console.log('\n🚀 Deploy a gh-pages\n');

  if (!fs.existsSync(DIST)) {
    console.error('❌ El directorio dist/ no existe. Corre npm run build primero.');
    process.exit(1);
  }

  assertDeployGuards();

  if (fs.existsSync(WORKTREE)) {
    console.log('🧹 Limpiando worktree anterior...');
    try {
      git(['worktree', 'remove', WORKTREE, '--force']);
    } catch {
      fs.rmSync(WORKTREE, { recursive: true, force: true });
      try { git(['worktree', 'prune']); } catch { }
    }
  }

  let branchExists = false;
  try {
    git(['fetch', 'origin', 'gh-pages', '--quiet']);
    branchExists = true;
  } catch {
    branchExists = false;
  }

  console.log('📁 Preparando worktree de gh-pages...');
  if (branchExists) {
    git(['worktree', 'add', WORKTREE, 'gh-pages']);
    gitInWorktree(['pull', 'origin', 'gh-pages', '--rebase', '--quiet']);
  } else {
    git(['worktree', 'add', '--orphan', '-b', 'gh-pages', WORKTREE]);
  }

  console.log('🗑️  Limpiando contenido anterior...');
  for (const entry of fs.readdirSync(WORKTREE)) {
    if (entry === '.git' || entry === '.nojekyll') continue;
    const full = path.join(WORKTREE, entry);
    fs.rmSync(full, { recursive: true, force: true });
  }

  console.log('📋 Copiando archivos del build...');
  copyDirRecursive(DIST, WORKTREE);

  fs.writeFileSync(path.join(WORKTREE, '.nojekyll'), '');

  const cnameSrc = path.join(ROOT, 'public', 'CNAME');
  if (fs.existsSync(cnameSrc)) {
    fs.copyFileSync(cnameSrc, path.join(WORKTREE, 'CNAME'));
  }

  const missingInWorktree = REQUIRED_BUILT_PATHS.filter(
    (rel) => !fs.existsSync(path.join(WORKTREE, rel))
  );
  if (missingInWorktree.length > 0) {
    console.error('\n⛔ Deploy abortado: el worktree quedo incompleto\n');
    for (const rel of missingInWorktree) console.error(` - falta ${rel}`);
    console.error('\nNo se commiteo nada. Revisa dist/ y public/.\n');
    try { git(['worktree', 'remove', WORKTREE, '--force']); } catch { }
    process.exit(1);
  }

  console.log('📦 Staging archivos (en lotes)...');
  const files = getAllFiles(WORKTREE).filter(f => f !== '.git');
  gitAddInBatches(files);

  try {
    execFileSync('git', ['add', '-A'], { cwd: WORKTREE, stdio: 'pipe' });
  } catch {
  }

  let hasChanges = false;
  try {
    const status = execFileSync('git', ['status', '--porcelain'], { cwd: WORKTREE }).toString().trim();
    hasChanges = status.length > 0;
  } catch {
    hasChanges = true;
  }

  if (!hasChanges) {
    console.log('\n✅ No hay cambios para deployar. gh-pages ya está actualizado.\n');
  } else {
    const date = new Date().toISOString().slice(0, 10);
    execFileSync('git', ['commit', '-m', `deploy: ${date}`], { cwd: WORKTREE, stdio: 'pipe' });
    console.log('✅ Commit creado');

    console.log('📤 Haciendo push a origin/gh-pages...');
    execFileSync('git', ['push', 'origin', 'gh-pages'], { cwd: WORKTREE, stdio: 'inherit' });
    console.log('\n✅ Deploy completado exitosamente!\n');
  }

  git(['worktree', 'remove', WORKTREE, '--force']);
}

main().catch(err => {
  console.error('\n❌ Error durante el deploy:', err.message);
  try {
    execFileSync('git', ['worktree', 'remove', WORKTREE, '--force'], { cwd: ROOT, stdio: 'pipe' });
  } catch { }
  process.exit(1);
});
