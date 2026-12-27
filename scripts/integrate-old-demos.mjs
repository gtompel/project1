import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();

const projects = [
  {
    id: 'hr',
    alias: '@hr',
    basePath: '/demo/hr',
    publicPath: '/demo/hr',
    source: path.join(root, 'old', 'kebab-master', 'kebab-master'),
  },
  {
    id: 'gto',
    alias: '@gto',
    basePath: '/demo/gto',
    publicPath: '/demo/gto',
    source: path.join(root, 'old', 'duel2hero-master', 'duel2hero-master'),
  },
  {
    id: 'fitportal',
    alias: '@fit',
    basePath: '/demo/fitportal',
    publicPath: '/demo/fitportal',
    source: path.join(root, 'old', 'FitPortal-main', 'FitPortal-main'),
  },
];

const skipNames = new Set([
  'node_modules',
  '.next',
  '.git',
  'package-lock.json',
  'pnpm-lock.yaml',
  'yarn.lock',
]);

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dest) {
  if (!fs.existsSync(src)) return;
  ensureDir(dest);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    if (skipNames.has(entry.name)) continue;
    const from = path.join(src, entry.name);
    const to = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDir(from, to);
    else fs.copyFileSync(from, to);
  }
}

function walk(dir, files = []) {
  if (!fs.existsSync(dir)) return files;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, files);
    else files.push(full);
  }
  return files;
}

function prefixInternalPath(value, prefix) {
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/demo/') || value.startsWith('/api/')) {
    return value;
  }
  if (value === '/') return prefix;
  return `${prefix}${value}`;
}

function prefixPublicPath(value, publicPrefix) {
  if (!value.startsWith('/') || value.startsWith('//') || value.startsWith('/demo/')) {
    return value;
  }
  return `${publicPrefix}${value}`;
}

function rewriteQuotedPaths(content, pattern, mapper) {
  return content.replace(pattern, (match, prefix, quote, value) => `${prefix}${quote}${mapper(value)}${quote}`);
}

function rewriteSource(content, project) {
  let next = content.replace(/(from\s+['"])@\//g, `$1${project.alias}/`);
  next = next.replace(/(import\s+['"])@\//g, `$1${project.alias}/`);
  next = next.replace(/(require\(\s*['"])@\//g, `$1${project.alias}/`);

  const prefix = project.basePath;
  const publicPrefix = project.publicPath;
  const mapRoute = (value) => prefixInternalPath(value, prefix);
  const mapPublic = (value) => prefixPublicPath(value, publicPrefix);

  next = rewriteQuotedPaths(next, /((?:href|to|callbackUrl|signIn|redirectTo)\s*[:=]\s*\{?)(['"])(\/[^'"]*)\2/g, mapRoute);
  next = rewriteQuotedPaths(next, /(router\.(?:push|replace)\(\s*)(['"])(\/[^'"]*)\2/g, mapRoute);
  next = rewriteQuotedPaths(next, /(redirect\(\s*)(['"])(\/[^'"]*)\2/g, mapRoute);
  next = rewriteQuotedPaths(next, /(pathname\s*===\s*)(['"])(\/[^'"]*)\2/g, mapRoute);
  next = rewriteQuotedPaths(next, /(startsWith\(\s*)(['"])(\/[^'"]*)\2/g, mapRoute);
  next = rewriteQuotedPaths(next, /((?:src|imageUrl|image_url)\s*[:=]\s*\{?)(['"])(\/[^'"]*)\2/g, mapPublic);

  next = next.replace(/(fetch\(\s*['"`])\/api\//g, `$1/api/demo/${project.id}/`);
  next = next.replace(/(fetch\(\s*['"`])\/api(['"`])/g, `$1/api/demo/${project.id}$2`);

  return next;
}

function scopeCss(content, className) {
  let css = content
    .replace(/@import\s+["']tailwindcss["'];?/g, '')
    .replace(/@import\s+["']tw-animate-css["'];?/g, '')
    .replace(/@tailwind\s+(base|components|utilities);?/g, '')
    .replace(/@custom-variant\s+dark[^;]*;/g, '');

  css = css.replace(/:root\b/g, `.${className}`);
  css = css.replace(/\.dark\b/g, `.dark .${className}, .${className}.dark`);
  css = css.replace(/(^|})\s*body\b/g, `$1 .${className}`);
  css = css.replace(/(^|})\s*html\b/g, `$1 .${className}`);
  return `/* Scoped demo styles for ${className} */\n.${className} {\n  min-height: 100vh;\n}\n${css}`;
}

function copyAppPages(project) {
  const appSrc = path.join(project.source, 'app');
  const appDest = path.join(root, 'app', 'demo', project.id);
  ensureDir(appDest);

  for (const file of walk(appSrc)) {
    const rel = path.relative(appSrc, file);
    if (rel === 'layout.tsx' || rel === 'layout.ts' || rel === 'globals.css' || rel === 'head.tsx') {
      continue;
    }
    if (rel.startsWith(`api${path.sep}`)) continue;
    const dest = path.join(appDest, rel);
    ensureDir(path.dirname(dest));
    fs.copyFileSync(file, dest);
  }
}

function copyApi(project) {
  const apiSrc = path.join(project.source, 'app', 'api');
  if (!fs.existsSync(apiSrc)) return;
  copyDir(apiSrc, path.join(root, 'app', 'api', 'demo', project.id));
}

function copyModuleCode(project) {
  const dest = path.join(root, 'modules', project.id);
  ensureDir(dest);
  for (const folder of ['components', 'lib', 'hooks', 'services', 'providers', 'types', 'prisma']) {
    copyDir(path.join(project.source, folder), path.join(dest, folder));
  }
  const extras = ['prisma.config.ts'];
  for (const extra of extras) {
    const from = path.join(project.source, extra);
    if (fs.existsSync(from)) fs.copyFileSync(from, path.join(dest, extra));
  }
}

function copyPublic(project) {
  copyDir(path.join(project.source, 'public'), path.join(root, 'public', 'demo', project.id));
}

function rewriteTree(dir, project) {
  for (const file of walk(dir)) {
    if (!/\.(ts|tsx|js|jsx|css|mjs)$/.test(file)) continue;
    const original = fs.readFileSync(file, 'utf8');
    const rewritten = rewriteSource(original, project);
    fs.writeFileSync(file, rewritten);
  }
}

function writeScopedCss(project) {
  const candidates = [
    path.join(project.source, 'app', 'globals.css'),
    path.join(project.source, 'styles', 'globals.css'),
  ];
  const sourceCss = candidates.find((file) => fs.existsSync(file));
  if (!sourceCss) return;
  const className = `demo-${project.id}`;
  const scoped = scopeCss(fs.readFileSync(sourceCss, 'utf8'), className);
  const dest = path.join(root, 'modules', project.id, 'demo.css');
  fs.writeFileSync(dest, scoped);
}

for (const project of projects) {
  copyModuleCode(project);
  copyAppPages(project);
  copyApi(project);
  copyPublic(project);
  rewriteTree(path.join(root, 'modules', project.id), project);
  rewriteTree(path.join(root, 'app', 'demo', project.id), project);
  rewriteTree(path.join(root, 'app', 'api', 'demo', project.id), project);
  writeScopedCss(project);
}

console.log('Integrated demo modules:', projects.map((p) => p.id).join(', '));
