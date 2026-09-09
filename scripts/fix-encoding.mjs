import { readFileSync, writeFileSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const dataDir = join(__dirname, '../src/data');

const files = readdirSync(dataDir).filter(f => f.endsWith('.js'));
files.forEach(file => {
  const fp = join(dataDir, file);
  let content = readFileSync(fp, 'utf8');
  const original = content;

  // Replace all mojibake em-dash variants with proper em dash (—)
  content = content.split('\u00e2\u20ac\u201c').join('\u2014');
  // en-dash variant
  content = content.split('\u00e2\u20ac\u201d').join('\u2013');
  // right single quote
  content = content.split('\u00e2\u20ac\u2122').join('\u2019');
  // left double quote
  content = content.split('\u00e2\u20ac\u0153').join('\u201c');
  // right double quote  
  content = content.split('\u00e2\u20ac').join('\u201d');

  // Remove any stray replacement characters
  content = content.replace(/\uFFFD/g, '');

  if (content !== original) {
    writeFileSync(fp, content, 'utf8');
    console.log('Fixed: ' + file);
  } else {
    console.log('Clean: ' + file);
  }
});
console.log('Done');
