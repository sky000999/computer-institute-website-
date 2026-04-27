const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Daily Labs Hands-on Practice make it white colour text
code = code.replace(/<div className="text-3xl font-black text-yellow-400 uppercase tracking-tighter text-center">Daily Labs<\/div>/g, '<div className="text-3xl font-black text-white uppercase tracking-tighter text-center">Daily Labs</div>');
code = code.replace(/<div className="text-\[10px\] font-black text-yellow-400 uppercase tracking-\[0\.2em\] mt-3 text-center">Hands-on Practice<\/div>/g, '<div className="text-[10px] font-black text-white uppercase tracking-[0.2em] mt-3 text-center">Hands-on Practice</div>');

// 2. Details into yellow colour 
// From: <div className="flex items-center gap-2 bg-black px-4 py-2 rounded-full group-hover:bg-black group-hover:text-white transition-all text-black">
code = code.replace(/<div className="flex items-center gap-2 bg-black px-4 py-2 rounded-full group-hover:bg-black group-hover:text-white transition-all text-black">/g, '<div className="flex items-center gap-2 bg-black px-4 py-2 rounded-full group-hover:bg-black group-hover:text-yellow-400 transition-all text-yellow-400">');

// 3. Modern Labs Equipped with the latest hardware and high-speed internet this sentence logo/icon into blue
// From: <Sparkles size={44} className="text-white mb-6" />
// Wait, when I applied blue earlier, did I touch it? "text-white mb-6". Let's change it.
code = code.replace(/<Sparkles size=\{44\} className="text-white mb-6" \/>/g, '<Sparkles size={44} className="text-blue-600 mb-6" />');

// 4. 8+ Professional Courses text white background blue
code = code.replace(/<div className="bg-yellow-400 px-6 py-3 rounded-full text-black text-sm font-black uppercase tracking-widest shadow-lg">/g, '<div className="bg-blue-600 px-6 py-3 rounded-full text-white text-sm font-black uppercase tracking-widest shadow-lg">');

// 5. Shape Your Future Today fully black colour text.
code = code.replace(/<h2 className="text-6xl font-black text-black leading-\[1\.1\] tracking-tighter mb-10 uppercase">Shape Your <br \/> Future <span className="text-blue-900 underline decoration-blue-900\/20">Today\.<\/span><\/h2>/g, 
  '<h2 className="text-6xl font-black text-black leading-[1.1] tracking-tighter mb-10 uppercase">Shape Your <br /> Future <span className="text-black underline decoration-black/20">Today.</span></h2>');

// 6. Ready to start your digital journey? Visit us or drop a message. This is white make it black and change sentence into something else
code = code.replace(/<p className="text-lg text-white mb-12 font-bold leading-relaxed">(\s*)Ready to start your digital journey\? Visit us or drop a message\.(\s*)<\/p>/g, 
  '<p className="text-lg text-black mb-12 font-bold leading-relaxed">$1Have a question about our curriculum or admissions? Reach out directly or drop by our Vijayapur campus.$2</p>');


// 7. Footer text invisbility fixes
// "Join The Community" from white to black
code = code.replace(/<span className="text-xs font-black text-white uppercase tracking-\[0\.25em\]">Join The Community<\/span>/g, '<span className="text-xs font-black text-black uppercase tracking-[0.25em]">Join The Community</span>');
// Social Icons from text-black on bg-black to text-white on bg-black
code = code.replace(/className="w-12 h-12 rounded-xl bg-black border border-white flex items-center justify-center text-black hover:bg-black hover:text-white transition-all shadow-sm"/g, 'className="w-12 h-12 rounded-xl bg-black border border-black flex items-center justify-center text-white hover:bg-neutral-800 transition-all shadow-sm"');
// Copyright text from white to black
code = code.replace(/<p className="text-\[10px\] font-black text-white tracking-\[0\.2em\] text-center uppercase">/g, '<p className="text-[10px] font-black text-black tracking-[0.2em] text-center uppercase">');

fs.writeFileSync('src/App.tsx', code);
console.log("Fixes deployed.");
