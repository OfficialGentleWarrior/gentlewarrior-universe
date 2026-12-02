const fs = require('node:fs');
const path = require('node:path');
const root = path.resolve(process.argv[2] || '.');
const base = path.join(root, 'our-impact', 'gallery', 'anniversary-2026');
const categories = ['event-highlights', 'games-activities', 'therapy-sponsorship-awarding', 'community-moments', 'event-materials-keepsakes'];
const albums = {};
for (const category of categories) {
  const folder = path.join(base, category);
  const files = fs.existsSync(folder) ? fs.readdirSync(folder, {withFileTypes:true}).filter(f => f.isFile() && /\.(jpg|jpeg|png|webp|avif)$/i.test(f.name)).map(f => f.name).sort((a,b) => a.localeCompare(b, undefined, {numeric:true})) : [];
  albums[category] = files.map(name => ({name, src: 'our-impact/gallery/anniversary-2026/' + category + '/' + encodeURIComponent(name)}));
}
const all = categories.flatMap(category => albums[category]);
const data = {event: 'anniversary-2026', total: all.length, albums: {all, ...albums}};
fs.writeFileSync(path.join(base, 'index.json'), JSON.stringify(data, null, 2));
console.log('Gallery index generated: ' + all.length + ' photos');
