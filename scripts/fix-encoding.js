const fs = require('fs');
const path = require('path');
const dataDir = path.join(__dirname, '../../src/data');

const files = fs.readdirSync(dataDir).filter(f => f.endsWith('.js'));
files.forEach(file => {
  const fp = path.join(dataDir, file);
  let content = fs.readFileSync(fp, 'utf8');
  const original = content;

  // Replace all mojibake em-dash variants with proper em dash
  // \u00e2\u20ac\u201c is the UTF-8 mis-decoded sequence for —
  content = content.split('\u00e2\u20ac\u201c').join('\u2014');
  content = content.split('\u00e2\u20ac\u2122').join('\u2019');
  content = content.split('\u00e2\u20ac\u0153').join('\u201c');
  content = content.split('\u00e2\u20ac').join('\u201d');

  // Also catch the garbled replacement-char sequences seen in PowerShell output
  // These show as  in the terminal
  content = content.replace(/\uFFFD/g, '');

  if (content !== original) {
    fs.writeFileSync(fp, content, 'utf8');
    console.log('Fixed: ' + file);
  } else {
    console.log('Clean: ' + file);
  }
});
console.log('Done');
