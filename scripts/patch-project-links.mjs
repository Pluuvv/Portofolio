// Patch GitHub/demo URLs into projects.js
import { readFileSync, writeFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const fp = join(__dirname, '../src/data/projects.js');
let content = readFileSync(fp, 'utf8');

// Smart Parking: add Canva demo
content = content.replace(
  /("Smart Parking UPNVJ"[\s\S]*?github: )null(,\s*demo: )null/,
  '$1null$2"https://canva.link/zrvieafch5ya9ri"'
);

// SocialAct: add GitHub
content = content.replace(
  /("SocialAct Platform"[\s\S]*?github: )null/,
  '$1"https://github.com/mfaatihyusron/socialact"'
);

// Restaurant POS: add GitHub
content = content.replace(
  /("Restaurant POS System"[\s\S]*?github: )null/,
  '$1"https://github.com/Pluuvv/PointOfSale"'
);

writeFileSync(fp, content, 'utf8');
console.log('Done — verifying:');

// Verify
const verify = readFileSync(fp, 'utf8');
const githubs = verify.match(/github: ".+"/g);
const demos = verify.match(/demo: ".+"/g);
console.log('GitHub links:', githubs);
console.log('Demo links:', demos);
