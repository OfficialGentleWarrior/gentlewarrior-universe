const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const base = path.join(__dirname, 'gallery', 'anniversary-2026');
const categories = ['event-highlights', 'games-activities', 'therapy-sponsorship-awarding', 'community-moments', 'event-materials-keepsakes'];
const apply = process.argv.includes('--apply');
const hash = p => crypto.createHash('sha256').update(fs.readFileSync(p)).digest('hex');
const plan = [];
let unchanged = 0;
for (const category of categories) {
  const folder = path.join(base, category);
  const entries = fs.readdirSync(folder, {withFileTypes:true});
  const files = entries.filter(e => e.isFile()).map(e => e.name).sort((a,b) => a.localeCompare(b, undefined, {numeric:true}));
  const occupied = new Set(entries.map(e => e.name.toLowerCase()));
  const photos = files.filter(n => n.toLowerCase().endsWith('.webp'));
  const numbered = new Set();
  let max = 0;
  const pending = [];
  for (const name of photos) {
    const suffix = name.startsWith(category + '_') ? name.slice(category.length + 1, -5) : '';
    const n = Number(suffix);
    if (Number.isSafeInteger(n) && n > 0 && name === category + '_' + String(n).padStart(3, '0') + '.webp') {
      if (numbered.has(n)) throw new Error('Duplicate number: ' + name);
      numbered.add(n); max = Math.max(max,n); unchanged++;
    } else { pending.push(name); }
  }
  for (const name of pending) {
    const target = category + '_' + String(++max).padStart(3, '0') + '.webp';
    if (occupied.has(target.toLowerCase())) throw new Error('Filename collision: ' + target);
    occupied.add(target.toLowerCase());
    const from = path.join(folder,name);
    const to = path.join(folder,target);
    plan.push({category,name,target,from,to,sha256:hash(from)});
  }
  console.log(category + ' | Photos: ' + photos.length + ' | To rename: ' + pending.length);
}
console.log('MODE: ' + (apply ? 'APPLY' : 'DRY RUN'));
for (const p of plan) console.log(p.category + ' | ' + p.name + ' -> ' + p.target);
console.log('TOTAL TO RENAME: ' + plan.length);
console.log('ALREADY STANDARDIZED: ' + unchanged);
if (apply) {
  const completed = [];
  try {
    for (const p of plan) {
      if (fs.existsSync(p.to)) throw new Error('Target already exists: ' + p.to);
      if (hash(p.from) === p.sha256) {
        fs.renameSync(p.from,p.to); completed.push(p);
        if (hash(p.to) === p.sha256) continue;
      }
      throw new Error('Integrity verification failed: ' + p.name);
    }
    console.log('SUCCESS: ' + completed.length + ' photos renamed and SHA-256 verified.');
  } catch (error) {
    for (const p of completed.reverse()) {
      try {
        if (fs.existsSync(p.from)) throw new Error('Original path occupied');
        fs.renameSync(p.to,p.from);
      } catch (e) { console.error('ROLLBACK ERROR: ' + p.to + ' | ' + e.message); }
    }
    console.error(error.message); process.exitCode = 1;
  }
} else { console.log('DRY RUN COMPLETE: No photos modified.'); }
