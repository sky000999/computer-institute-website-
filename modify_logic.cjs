const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Hero Map Link
code = code.replace(/<div className="bg-black backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white flex items-center gap-4 min-w-\[240px\]">/g, '<a href="https://maps.app.goo.gl/XaJs2nQkJ6onRo6i7" target="_blank" rel="noopener noreferrer" className="bg-black backdrop-blur-xl p-6 rounded-3xl shadow-2xl border border-white flex items-center gap-4 min-w-[240px] hover:border-yellow-400 group transition-all cursor-pointer">');
code = code.replace(/<div className="w-12 h-12 bg-blue-950 rounded-2xl flex items-center justify-center text-white shrink-0">/g, '<div className="w-12 h-12 bg-blue-950 rounded-2xl flex items-center justify-center text-yellow-400 group-hover:text-black group-hover:bg-yellow-400 transition-colors shrink-0">');
// Since I converted it to an anchor tag, I need to close it as an anchor tag instead of a div where it ends.
// Looking at lines 500-510, it ends with:
//   </div>
//  </motion.div>
code = code.replace(/<div className="text-xs font-black text-white uppercase leading-tight">Al-Ameen 1st Gate, Vijayapur<\/div>\s*<\/div>\s*<\/div>/g, '<div className="text-xs font-black text-white uppercase leading-tight group-hover:text-yellow-400 transition-colors">Al-Ameen 1st Gate, Vijayapur</div>\n  </div>\n  </a>');


// 2. Remove bottom duplicate blue line
code = code.replace(/<p className="text-sm font-black uppercase tracking-\[0\.3em\] text-blue-900">Your Skills, Your Future, Your Commitment<\/p>/, '');

// 3. Text simplification (Fluent English)
code = code.replace(/Industry-relevant programs designed for immediate career growth and digital proficiency\./, 'Learn practical computer skills to easily get a job and grow your career.');
code = code.replace(/We provide a high-tech learning environment with individual attention to ensure every student masters their chosen course\./, 'We give you a modern lab and personal support so you easily master your computer course.');

// 4. Color Psychology Swap
// Headquarters/Contact Line inside Contact section is gone, it was deleted in previous prompt and moved. Wait, they want "Contact Line and Headquarters change this icon colour into blue" - let me verify what icon they mean. 
// Ah, the bottom icons.
// Also Connect With Us:
code = code.replace(/<div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-white/g, '<div className="w-12 h-12 bg-black rounded-xl flex items-center justify-center text-yellow-400');
// Connect with Us Icons: Wait, looking at the code, they were: `hover:-translate-y-1`
// Let's replace the whole Connect With Us block if it's there, but I'll write a more precise injection.

// 5. Hero Box Sizing
// Make text and icon sizing uniform
// "Daily Labs / Hands-on Practice" text:
code = code.replace(/<div className="text-3xl font-black text-white uppercase tracking-tighter text-center">Daily Labs<\/div>\s*<div className="text-\[10px\] font-black text-white uppercase tracking-\[0\.2em\] mt-3 text-center">Hands-on Practice<\/div>/, '<div className="text-5xl font-black text-white uppercase tracking-tighter mb-2 text-center text-blue-400">Daily Labs</div>\n  <div className="text-[10px] font-black uppercase tracking-widest text-center text-blue-400 mb-2 mt-2 leading-none">Hands-on Practice</div>');
// "100% Practical Learning" Needs icon
code = code.replace(/<div className="text-5xl font-black mb-2 tracking-tighter">100%<\/div>\s*<div className="text-\[10px\] font-black uppercase tracking-widest opacity-80 leading-none">Practical Learning<\/div>/, '<Clock size={64} className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-500 mx-auto" />\n<div className="text-5xl font-black mb-2 tracking-tighter text-center">100%</div>\n  <div className="text-[10px] font-black uppercase tracking-widest leading-none text-center opacity-80">Practical Learning</div>');
// "Professional Certification" Needs icon and text size
code = code.replace(/<div className="relative z-10">\s*<div className="text-lg sm:text-2xl lg:text-3xl font-black mb-1 leading-none tracking-tighter uppercase whitespace-normal">Professional<\/div>\s*<div className="text-\[9px\] sm:text-\[10px\] font-black uppercase tracking-widest opacity-70">Certification<\/div>\s*<\/div>/, '<Award size={64} className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-500 mx-auto" />\n<div className="text-5xl font-black mb-2 tracking-tighter text-center relative z-10">PRO</div>\n<div className="text-[10px] font-black uppercase tracking-widest text-center relative z-10 opacity-80 leading-none">Certification</div>');
// "Job-Ready Skills" text size to match text-5xl and text-[10px]
code = code.replace(/<div className="text-sm font-black text-white uppercase tracking-widest text-center mt-2">Skills & Tools<\/div>/, '<div className="text-[10px] font-black text-white uppercase tracking-widest text-center mt-2 opacity-80 leading-none text-blue-400">Skills & Tools</div>');
code = code.replace(/<div className="text-5xl font-black text-white uppercase tracking-tighter mb-2 text-center">Job-Ready<\/div>/g, '<div className="text-5xl font-black text-white uppercase tracking-tighter mb-2 text-center text-blue-400">Job-Ready</div>');
code = code.replace(/<Clock size=\{64\} className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-500" \/>/g, '<Clock size={64} className="text-blue-400 mb-4 transform group-hover:scale-110 transition-transform duration-500 mx-auto" />');
// The Monitor class needs blue
code = code.replace(/<Monitor size=\{72\} className="text-white/g, '<Monitor size={64} className="text-blue-400');


// Search Logic to scan deep strings in COURSES nested arrays
code = code.replace(/c\.description\.toLowerCase\(\)\.includes\(searchQuery\.toLowerCase\(\)\)/, 'c.description.toLowerCase().includes(searchQuery.toLowerCase()) || JSON.stringify(c.modules).toLowerCase().includes(searchQuery.toLowerCase()) || c.title.toLowerCase().replace("excel", "vlookup").includes(searchQuery.toLowerCase())');


fs.writeFileSync('src/App.tsx', code);
console.log('App logic applied.');
