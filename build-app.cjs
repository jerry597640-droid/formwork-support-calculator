// Inline src/formwork-app.js (readable source of the published v2.5 tool) into index.html.
// Usage: node build-app.cjs
const fs = require('fs'), p = __dirname + '/';
const html = fs.readFileSync(p + 'index.html', 'utf8');
const app = fs.readFileSync(p + 'src/formwork-app.js', 'utf8');
if (/<\/script/i.test(app)) throw new Error('src/formwork-app.js must not contain a literal </script');
const open = '<div id="app">';
const start = html.indexOf('<script>', html.indexOf(open));
const end = html.indexOf('</script>', start);
if (start < 0 || end < 0) throw new Error('app script block not found');
const out = html.slice(0, start + 8) + app.trimEnd() + html.slice(end);
fs.writeFileSync(p + 'index.html', out);
console.log('index.html updated, ' + Buffer.byteLength(out) + ' bytes');
