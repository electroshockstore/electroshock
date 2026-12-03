#!/usr/bin/env node
/**
 * deploy-gh-pages.js
 * Deploy manual a la rama gh-pages evitando el error ENAMETOOLONG de Windows.
 * Usa git worktree para trabajar con la rama gh-pages en un directorio temporal,
 * copia los archivos del build en lotes y hace el commit/push.
 */

import { execSync } from 'child_process';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const DIST = path.join(ROOT, 'dist');
const WORKTREE = path.join(ROOT, '.gh-pages-deploy');

// Rutas que el build DEBE contener. El deploy borra el contenido previo de
// gh-pages y hace `git add -A`, asi que cualquier archivo ausente en dist/
// se publica como deletion. Estas rutas evitan perder paginas sueltas.
const REQUIRED_BUILT_PATHS = [
  'index.html',
  'sw.js',
  'fitapp360/legal/index.html',
  'fitapp360/legal/eliminar-cuenta.html',
  'fitapp360/legal/politica-de-privacidad.html',
];

// Marcador obligatorio en el service worker publicado. Sin el, los clientes
// que todavia tienen el precache viejo nunca se desregistran.
const KILL_SWITCH_MARKER = 'electroshock-kill-switch';

const EXPECTED_BRANCH = 'main';

function exec(cmd, opts = {}) {
  console.log(`  > ${cmd}`);
  return execSync(cmd, { cwd: ROOT, stdio: 'pipe', ...opts }).toString().trim();
}

function execInWorktree(cmd) {
  console.log(`  > ${cmd}`);
  return execSync(cmd, { cwd: WORKTREE, stdio: 'pipe' }).toString().trim();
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

// Añadir archivos a git en lotes para evitar ENAMETOOLONG
function gitAddInBatches(files, batchSize = 50) {
  for (let i = 0; i < files.length; i += batchSize) {
    const batch = files.slice(i, i + batchSize);
    const quoted = batch.map(f => `"${f}"`).join(' ');
    execSync(`git add ${quoted}`, { cwd: WORKTREE, stdio: 'pipe' });
  }
}

// Verifica que el build salga del arbol correcto antes de tocar gh-pages.
// Un deploy desde un checkout viejo borra todo lo que solo vive en main.
function assertDeployGuards() {
  const errors = [];

  // 1. Rama esperada
  const allowAnyBranch = process.env.DEPLOY_ALLOW_BRANCH === '1';
  const branch = exec('git rev-parse --abbrev-ref HEAD');
  if (!allowAnyBranch && branch !== EXPECTED_BRANCH) {
    errors.push(
      `Estas en la rama "${branch}", no en "${EXPECTED_BRANCH}".\n` +
      `   El deploy debe correr desde ${EXPECTED_BRANCH} actualizado.\n` +
      `   Usa DEPLOY_ALLOW_BRANCH=1 solo si sabes exactamente lo que haces.`
    );
  }

  // 2. HEAD no puede estar atras de origin/<branch>
  try {
    exec(`git fetch origin ${EXPECTED_BRANCH} --quiet`);
    const behind = Number(exec(`git rev-list --count HEAD..origin/${EXPECTED_BRANCH}`));
    if (behind > 0) {
      errors.push(
        `HEAD esta ${behind} commit(s) atras de origin/${EXPECTED_BRANCH}.\n` +
        `   Corre: git pull origin ${EXPECTED_BRANCH}`
      );
    }
  } catch (err) {
    errors.push(`No se pudo verificar origin/${EXPECTED_BRANCH}: ${err.message}`);
  }

  // 3. Rutas obligatorias presentes en dist/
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

  // 4. sw.js tiene que ser el kill-switch y nunca un service worker de precache.
  //    Un SW que precachea index.html y los assets congela a cada cliente en el
  //    deploy que instalo: eso es lo que dejo varias versiones vivas a la vez.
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
    // Se ignoran los comentarios: el archivo explica el bug historico y nombra
    // las APIs viejas a proposito. Solo importa el codigo ejecutable.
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

  // Verificar que dist existe
  if (!fs.existsSync(DIST)) {
    console.error('❌ El directorio dist/ no existe. Corre npm run build primero.');
    process.exit(1);
  }

  assertDeployGuards();

  // Limpiar worktree anterior si quedó colgado
  if (fs.existsSync(WORKTREE)) {
    console.log('🧹 Limpiando worktree anterior...');
    try {
      exec(`git worktree remove "${WORKTREE}" --force`);
    } catch {
      fs.rmSync(WORKTREE, { recursive: true, force: true });
      try { exec('git worktree prune'); } catch { /* nada que podar */ }
    }
  }

  // Verificar si existe la rama gh-pages remota
  let branchExists = false;
  try {
    exec('git fetch origin gh-pages --quiet');
    branchExists = true;
  } catch {
    branchExists = false;
  }

  // Crear worktree apuntando a gh-pages
  console.log('📁 Preparando worktree de gh-pages...');
  if (branchExists) {
    exec(`git worktree add "${WORKTREE}" gh-pages`);
    // Actualizar con origin
    execInWorktree('git pull origin gh-pages --rebase --quiet');
  } else {
    // Crear rama huérfana
    exec(`git worktree add --orphan -b gh-pages "${WORKTREE}"`);
  }

  // Borrar contenido viejo del worktree (excepto .git)
  console.log('🗑️  Limpiando contenido anterior...');
  for (const entry of fs.readdirSync(WORKTREE)) {
    if (entry === '.git' || entry === '.nojekyll') continue;
    const full = path.join(WORKTREE, entry);
    fs.rmSync(full, { recursive: true, force: true });
  }

  // Copiar dist/ al worktree
  console.log('📋 Copiando archivos del build...');
  copyDirRecursive(DIST, WORKTREE);

  // Asegurar .nojekyll
  fs.writeFileSync(path.join(WORKTREE, '.nojekyll'), '');

  // Copiar CNAME si existe en public
  const cnameSrc = path.join(ROOT, 'public', 'CNAME');
  if (fs.existsSync(cnameSrc)) {
    fs.copyFileSync(cnameSrc, path.join(WORKTREE, 'CNAME'));
  }

  // Red de seguridad final: si algo no llego al worktree, no se commitea
  const missingInWorktree = REQUIRED_BUILT_PATHS.filter(
    (rel) => !fs.existsSync(path.join(WORKTREE, rel))
  );
  if (missingInWorktree.length > 0) {
    console.error('\n⛔ Deploy abortado: el worktree quedo incompleto\n');
    for (const rel of missingInWorktree) console.error(` - falta ${rel}`);
    console.error('\nNo se commiteo nada. Revisa dist/ y public/.\n');
    try { exec(`git worktree remove "${WORKTREE}" --force`); } catch { /* no habia worktree */ }
    process.exit(1);
  }

  // Añadir archivos en lotes
  console.log('📦 Staging archivos (en lotes)...');
  const files = getAllFiles(WORKTREE).filter(f => f !== '.git');
  gitAddInBatches(files);
  
  // También hacer git add -A para capturar deletions (en caso de archivos removidos)
  try {
    execSync('git add -A', { cwd: WORKTREE, stdio: 'pipe' });
  } catch {
    // Si falla por ENAMETOOLONG, los lotes anteriores son suficientes
  }

  // Verificar si hay cambios
  let hasChanges = false;
  try {
    const status = execSync('git status --porcelain', { cwd: WORKTREE }).toString().trim();
    hasChanges = status.length > 0;
  } catch {
    hasChanges = true;
  }

  if (!hasChanges) {
    console.log('\n✅ No hay cambios para deployar. gh-pages ya está actualizado.\n');
  } else {
    // Commit
    const date = new Date().toISOString().slice(0, 10);
    execSync(`git commit -m "deploy: ${date}"`, { cwd: WORKTREE, stdio: 'pipe' });
    console.log('✅ Commit creado');

    // Push
    console.log('📤 Haciendo push a origin/gh-pages...');
    execSync('git push origin gh-pages', { cwd: WORKTREE, stdio: 'inherit' });
    console.log('\n✅ Deploy completado exitosamente!\n');
  }

  // Limpiar worktree
  exec(`git worktree remove "${WORKTREE}" --force`);
}

main().catch(err => {
  console.error('\n❌ Error durante el deploy:', err.message);
  // Intentar limpiar worktree
  try {
    execSync(`git worktree remove "${WORKTREE}" --force`, { cwd: ROOT, stdio: 'pipe' });
  } catch { /* el worktree ya estaba limpio */ }
  process.exit(1);
});
