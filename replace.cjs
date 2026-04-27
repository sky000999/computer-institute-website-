const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Replace all background color variations with generic bg-black
code = code.replace(/bg-brand-bg/g, 'bg-black');
code = code.replace(/bg-white/g, 'bg-black');
code = code.replace(/bg-brand-navy-dark/g, 'bg-black');
code = code.replace(/bg-brand-navy/g, 'bg-black');
code = code.replace(/bg-brand-primary/g, 'bg-black');

// Force text to be white 
code = code.replace(/text-brand-navy-dark/g, 'text-white');
code = code.replace(/text-brand-navy/g, 'text-white');
// we will also change text-brand-primary to white so it's not yellow
code = code.replace(/text-brand-primary/g, 'text-gray-300');

// Borders to gray/white
code = code.replace(/border-brand-primary/g, 'border-white/20');
code = code.replace(/border-brand-indigo-light/g, 'border-white/10');

// Force dark mode on wrapper and remove dynamic transition
code = code.replace(/isDark \? 'dark bg-brand-navy-dark' : 'bg-brand-bg'/g, `'dark bg-black'`);
code = code.replace(/bg-white dark:bg-brand-navy-dark/g, 'bg-black');

// Drop shadow styles and hover effects that may introduce colors
code = code.replace(/hover:bg-brand-primary-dark/g, 'hover:bg-neutral-900');
code = code.replace(/hover:bg-brand-navy-dark/g, 'hover:bg-neutral-900');
code = code.replace(/hover:bg-white/g, 'hover:bg-neutral-900');
code = code.replace(/hover:text-brand-primary/g, 'hover:text-white');
code = code.replace(/group-hover:bg-brand-primary/g, 'group-hover:bg-neutral-800');

fs.writeFileSync('src/App.tsx', code);
console.log("Replacements complete!");
