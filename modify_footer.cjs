const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace Headquarters & Contact Location Colors
code = code.replace(/<div className="p-4 bg-yellow-400 rounded-2xl text-black shrink-0 shadow-lg">\s*<MapPin size=\{28\} \/>\s*<\/div>/, '<div className="p-4 bg-blue-400 rounded-2xl text-black shrink-0 shadow-lg">\n         <MapPin size={28} />\n      </div>');

code = code.replace(/<div className="p-4 bg-yellow-400 rounded-2xl text-black shrink-0 shadow-lg">\s*<Phone size=\{28\} \/>\s*<\/div>/, '<div className="p-4 bg-blue-400 rounded-2xl text-black shrink-0 shadow-lg">\n         <Phone size={28} />\n      </div>');

// Remove border from black icon backgrounds on footer so it matches precisely
// Change social icons bg to yellow and icon text to black
code = code.replace(/className="w-12 h-12 rounded-xl bg-black border border-black flex items-center justify-center text-white hover:bg-neutral-800 transition-all shadow-sm"/g, 'className="w-12 h-12 rounded-xl bg-yellow-400 flex items-center justify-center text-black hover:bg-yellow-500 hover:-translate-y-1 transition-all shadow-sm"');


fs.writeFileSync('src/App.tsx', code);
console.log('App Footer applied.');
