// Copies the certificate verification files into public/ after build.js runs.
// Add any new certificate-related files to this list.
const fs = require('fs');
const path = require('path');

const OUT = path.join(__dirname, 'public');
for (const file of ['verify.html', 'certificates.json']) {
  const src = path.join(__dirname, file);
  if (!fs.existsSync(src)) {
    console.error('copy-verify: missing ' + file);
    process.exit(1);
  }
  fs.mkdirSync(OUT, { recursive: true });
  fs.copyFileSync(src, path.join(OUT, file));
}
console.log('copy-verify: copied certificate verification files.');
