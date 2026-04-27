const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. "Close Details" to yellow
code = code.replace(/className="mt-12 md:hidden w-full py-4 rounded-2xl bg-white font-bold uppercase text-xs tracking-widest"/g, 
  'className="mt-12 md:hidden w-full py-4 rounded-2xl bg-yellow-400 text-black shadow-lg hover:bg-yellow-500 font-bold uppercase text-xs tracking-widest"');

// 2. Mobile Modal Layout "it is not full screen make it full screen and icon is not showing when I opened course details"
// "ENROLL now is at very bottom make it little upside so we can see it full"
// Change the modal wrappers:
// From: className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-10"
// To: className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-10"
code = code.replace(/className="fixed inset-0 z-\[60\] flex items-center justify-center p-4 md:p-10"/g, 
  'className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-10"');

// From: className="relative bg-white w-full max-w-4xl rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row transition-colors"
// To make it h-full on mobile, rounded-none on mobile (for full screen). And add a pb on the right side.
code = code.replace(/className="relative bg-white w-full max-w-4xl rounded-\[3rem\] overflow-hidden shadow-2xl flex flex-col md:flex-row transition-colors"/g, 
  'className="relative bg-white w-full h-full md:h-auto max-h-[100dvh] md:max-w-4xl md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row transition-colors"');

// 3. For the Icon not showing (It was bg-white text-black on black background maybe?)
// Wait, the icon wrapper is: <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-xl">
// The icon was given no text color so it inherited white from the parent! Let's make the icon specifically black.
code = code.replace(/<div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-xl">/g, 
  '<div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-xl text-black">');

// 4. "Enroll Now" cutoff fix. The right column has flex-1 overflow-y-auto max-h-[70vh] md:max-h-none. 
// We should make it max-h-none on mobile too since the parent is max-h-[100dvh] and flex col. 
// And we pad the bottom substantially so it doesn't get clipped.
code = code.replace(/<div className="p-12 md:p-16 flex-1 overflow-y-auto max-h-\[70vh\] md:max-h-none">/g, 
  '<div className="p-8 pb-32 md:p-16 flex-1 overflow-y-auto">');

// Full name background is black make it white and text into black
code = code.replace(/className={`w-full p-4 bg-black rounded-2xl border-2 focus:border-white focus:bg-black :bg-black outline-none transition-all font-bold text-sm text-white \$\{errors\.name \? 'border-red-400 ' : 'border-transparent'\}`} /g,
  'className={`w-full p-4 bg-white rounded-2xl border-2 focus:border-black outline-none transition-all font-bold text-sm text-black ${errors.name ? \'border-red-400 \' : \'border-black\'}`}');

fs.writeFileSync('src/App.tsx', code);
console.log("Modal and Form Fixes applied.");
