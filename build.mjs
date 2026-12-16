// Zet «Kaartnaam» / «Tekst|Scryfall-naam» in template.html om naar kaartlinks met hover-preview.
import { readFileSync, writeFileSync } from 'node:fs';

const esc = s => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
let html = readFileSync(new URL('./template.html', import.meta.url), 'utf8');
let n = 0;
html = html.replace(/«([^»]+)»/g, (_, raw) => {
  const [label, name = label] = raw.split('|');
  n++;
  const url = 'https://scryfall.com/search?q=' + encodeURIComponent('!"' + name + '"');
  // Eerste "kaart" in de intro (#) is Hei Bai zelf
  return `<a class="card" data-card="${esc(name)}" href="${url}" target="_blank" rel="noopener">${esc(label)}</a>`;
});
writeFileSync(new URL('./index.html', import.meta.url), html);
console.log(`index.html gebouwd, ${n} kaartlinks`);
