const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const root = path.resolve(__dirname, '..');
const output = path.join(root, '_site');
const blocked = new Set(['docs', 'docs-private', 'forge-backend', 'community-hub-backend', 'scripts', 'backend', 'functions', 'server', 'private', 'credentials', 'secrets', 'tests', 'test', 'node_modules']);
const extensions = new Set(['html', 'css', 'js', 'mjs', 'png', 'jpg', 'jpeg', 'webp', 'svg', 'gif', 'ico', 'pdf', 'woff', 'woff2', 'ttf', 'mp3', 'ogg', 'wav', 'mp4', 'webm', 'webmanifest']);

function walk(dir, relative = '') {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const next = relative ? relative + '/' + entry.name : entry.name;
    if (entry.name.startsWith('.') || blocked.has(entry.name.toLowerCase()) || entry.isSymbolicLink() || next.startsWith('forge/uploads/')) throw new Error('Internal or unsafe deployment entry: ' + next);
    if (entry.isDirectory()) return walk(path.join(dir, entry.name), next);
    if (entry.isFile() === false) throw new Error('Invalid deployment entry: ' + next);
    const ext = path.posix.extname(next).slice(1).toLowerCase();
    const parts = next.split('/');
    const galleryJson = parts.length === 4 && parts[0] === 'our-impact' && parts[1] === 'gallery' && ['index.json', 'videos.json'].includes(parts[3]);
    if (next !== 'CNAME' && next !== 'variants/GentleWarriorQuiz.jsx' && galleryJson === false && extensions.has(ext) === false) throw new Error('Unapproved deployment file: ' + next);
    if (next.includes('.test.') || next.includes('.spec.') || next.includes('.config.')) throw new Error('Development source exposed: ' + next);
    return [next];
  });
}

const published = new Set(walk(output));
const required = ['CNAME', 'index.html', 'community-hub/index.html', 'gaming-hub/index.html', 'links/index.html', 'heart-defender.html', 'cp-myths-quiz.html', 'gwar-master-roadmap.pdf', 'burning-well/index.html', 'burning-well/admin/index.html', 'burning-well/event/index.html', 'burning-well/create-event/index.html'];
const tracked = execFileSync('git', ['-C', root, 'ls-files', '-z'], { encoding: 'utf8' }).split(String.fromCharCode(0)).filter(Boolean);
for (const file of tracked) if (file.endsWith('.html') && file.startsWith('burning-well/') === false) required.push(file);
for (const file of required) if (published.has(file) === false) throw new Error('Required page missing: ' + file);
if (fs.readFileSync(path.join(output, 'CNAME'), 'utf8').trim() !== 'gentlewarrior.world') throw new Error('Custom domain mismatch');

const gallery = JSON.parse(fs.readFileSync(path.join(output, 'our-impact/gallery/anniversary-2026/index.json'), 'utf8'));
if (gallery.total !== gallery.albums.all.length) throw new Error('Gallery count mismatch');
for (const item of gallery.albums.all) if (published.has(decodeURIComponent(item.src)) === false) throw new Error('Gallery image missing: ' + item.src);
console.log('Published files verified: ' + published.size);
console.log('Existing HTML pages: PASSED');
console.log('Custom domain preservation: PASSED');
console.log('Internal file exclusion: PASSED');
console.log('Gallery image references: PASSED');
