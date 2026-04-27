const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');
code = code.replace(/<\/p>\s*<div className="relative">/g, '</p></div><div className="relative">');
fs.writeFileSync('src/App.tsx', code);
console.log('Fixed tags');
