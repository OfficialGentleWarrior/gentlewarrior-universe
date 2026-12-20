const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '_site');
const ROOT_FILES = new Set(["CNAME","HongsCollab.jpg","about.html","announcements.html","avatar.png","background.png","burning-well-poster.jpg","ca.html","card-back.png","chart.html","chibi-warrior.png","coin.png","context-rules.js","cp-myths-quiz.html","cta.html","flappy-share.png","game-over.png","game.html","gentle-heart-bot.html","ground.png","gwar-master-roadmap.pdf","heart-defender.html","heart-emblem.png","hero-full.jpg","hero-kneel.jpg","hero-portrait.jpg","home.html","icon-192.png","icon-512.png","icon-ig.png","icon-maskable.png","icon-telegram.png","icon-tiktok.png","icon-x.png","index.html","kindness-counter.html","logic.js","replies.js","roadmap-cover.png","roadmap.png","service-worker.js","shield.png","socials.html","style.css","sword.png","symbol-aurelion.png","symbol-cape.png","symbol-emerald.png","symbol-gaialune.png","symbol-gentle.png","symbol-gentlewarrior.png","symbol-heart.png","symbol-ignara.png","symbol-memory.png","symbol-shield-heart.png","symbol-solyndra.png","symbol-umbrath.png","symbol-warrior.png","symbol-zeratheon.png","symbols.html","tap-start.png","test.html","ui.js"]);
const PUBLIC_DIRS = new Set(['IMAGES', 'assets', 'community-hub', 'deals', 'forge', 'gaming-hub', 'links', 'little-wins', 'our-impact', 'pillars-match', 'responses', 'roadmap', 'shop', 'transparency', 'variants']);
const BLOCKED_DIRS = new Set(['docs', 'docs-private', 'backend', 'functions', 'server', 'node_modules', 'tests', 'test', 'private', 'credentials', 'secrets']);
const STATIC_TYPES = new Set(['html', 'css', 'js', 'mjs', 'png', 'jpg', 'jpeg', 'webp', 'svg', 'gif', 'ico', 'pdf', 'woff', 'woff2', 'ttf', 'mp3', 'ogg', 'wav', 'mp4', 'webm', 'webmanifest']);

function isPublicFile(relative) {
  const parts = relative.split('/');
  if (parts.some(part => part.startsWith('.'))) return false;
  if (parts.length === 1) return ROOT_FILES.has(relative);
  if (PUBLIC_DIRS.has(parts[0]) === false) return false;
  if (parts.some(part => BLOCKED_DIRS.has(part.toLowerCase()))) return false;
  if (relative.startsWith('forge/uploads/')) return false;
  if (relative === 'variants/GentleWarriorQuiz.jsx') return true;
  const ext = path.posix.extname(relative).slice(1).toLowerCase();
  if (ext === 'json') return parts.length === 4 && parts[0] === 'our-impact' && parts[1] === 'gallery' && ['index.json', 'videos.json'].includes(parts[3]);
  if (relative.includes('.test.') || relative.includes('.spec.') || relative.includes('.config.')) return false;
  return STATIC_TYPES.has(ext);
}

const tracked = execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8' }).split(String.fromCharCode(0)).filter(Boolean);
const approved = tracked.filter(isPublicFile);
fs.mkdirSync(output);
for (const relative of approved) {
  const source = path.join(root, relative);
  const destination = path.join(output, relative);
  if (fs.lstatSync(source).isFile() === false) throw new Error('Invalid website source: ' + relative);
  fs.mkdirSync(path.dirname(destination), { recursive: true });
  fs.copyFileSync(source, destination, fs.constants.COPYFILE_EXCL);
}
console.log('Public website files copied: ' + approved.length);
console.log('Excluded repository files: ' + (tracked.length - approved.length));
console.log('Controlled Pages preparation completed successfully');
