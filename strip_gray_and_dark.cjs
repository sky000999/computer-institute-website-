const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// --- 1. REMOVE DARK MODE LOGIC ---
// Remove Navbar props interface
code = code.replace(/\{ isDark, toggleTheme \}: \{ isDark: boolean; toggleTheme: \(\) => void \}/g, '');
code = code.replace(/<Navbar isDark=\{isDark\} toggleTheme=\{toggleTheme\} \/>/g, '<Navbar />');

// Remove dark mode toggle buttons from Navbar
code = code.replace(/<button[^>]*onClick=\{toggleTheme\}[^>]*>[\s\S]*?<\/button>/g, '');
code = code.replace(/const toggleTheme = \(\) => setIsDark\(!isDark\);\n/g, '');
code = code.replace(/const \[isDark, setIsDark\] = useState\(false\);\n/g, '');

// Remove dark: classes
code = code.replace(/dark:[a-zA-Z0-9_\-\.\/]+/g, '');

// Remove dynamic wrapper logic
code = code.replace(/className=\{\`min-h-screen font-sans \$\{isDark \? 'dark bg-black' : 'bg-\[#fcfcfc\] text-black'\} transition-colors duration-300\`\}/g,
  `className="min-h-screen font-sans bg-white text-black transition-colors duration-300"`);

// --- 2. REPLACE GRAY TRACES ---
// Backgrounds & Sections
code = code.replace(/bg-\[#fcfcfc\]/g, 'bg-white');
code = code.replace(/bg-\[#fafafa\]/g, 'bg-white');

// Colors like text-gray-500. Wait, when on white bg, it should be black.
code = code.replace(/text-gray-600/g, 'text-black');
code = code.replace(/text-gray-[56]00/g, 'text-black');
code = code.replace(/text-gray-[34]00/g, 'text-white'); // assuming inside black boxes

// Borders
code = code.replace(/border-gray-200/g, 'border-black');
code = code.replace(/border-gray-100/g, 'border-black');

// Gray backgrounds
code = code.replace(/bg-gray-100/g, 'bg-white');
code = code.replace(/bg-gray-50/g, 'bg-white');
code = code.replace(/bg-gray-[0-9]+/g, 'bg-white');

// Clean up weird text colors and fix contrast logic
// Opacity colors in tailwind (e.g. text-white/50) render as gray. Make them pure white or pure black:
code = code.replace(/text-white\/[0-9]+/g, 'text-white');
code = code.replace(/bg-white\/[0-9]+/g, 'bg-white');
code = code.replace(/border-white\/[0-9]+/g, 'border-white');

code = code.replace(/bg-black\/[0-9]+/g, 'bg-black');
code = code.replace(/text-black\/[0-9]+/g, 'text-black');
code = code.replace(/border-black\/[0-9]+/g, 'border-black');

// Clean up extraneous spacing
code = code.replace(/ {2,}/g, ' ');

fs.writeFileSync('src/App.tsx', code);
console.log("Stripped gray and dark mode.");
