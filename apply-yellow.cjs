const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Notification Bar injection
code = code.replace(/<nav className="fixed top-0 w-full z-50 bg-blue-950 border-b border-blue-900 backdrop-blur-md transition-colors duration-300">/g,
  `<nav className="fixed top-0 w-full z-50 flex flex-col transition-colors duration-300">
      <div className="bg-yellow-400 w-full text-black py-2 text-center text-[10px] sm:text-xs font-black uppercase tracking-widest border-b border-yellow-500/30">
         ⭐ Comprehensive Computer Training & Daily Lab Practice
      </div>
      <div className="bg-blue-950 border-b border-blue-900 backdrop-blur-md">`
);

// We need to perfectly balance the HTML closing wrapper for that extra div if we add it. 
// Instead of an extra div that we have to track through the entire component, let's just make sure we close the `div className="bg-blue-950...` right at the `</nav>`!
code = code.replace(/<\/AnimatePresence>\s*<\/nav>/g,
  `  </AnimatePresence>\n      </div>\n    </nav>`);


// 2. The Primary Buttons (CTAs)

// Navbar: ENROLL NOW
code = code.replace(/href="#contact"(\s*)className="bg-black text-white px-10 py-4/g, 'href="#contact"$1className="bg-yellow-400 text-black shadow-lg hover:bg-yellow-500 px-10 py-4');

// Hero: START LEARNING and EXPLORE COURSES
// We change both to yellow with black text.
code = code.replace(/className="flex-1 text-center px-1 py-4 sm:px-10 sm:py-5 bg-black text-white/g, 'className="flex-1 text-center px-1 py-4 sm:px-10 sm:py-5 bg-yellow-400 text-black border-2 border-yellow-400');

// Modal: Enroll Now
// It matched: href="#contact" \n onClick={onClose}\n className="px-10 py-5 bg-black text-white...
code = code.replace(/className="px-10 py-5 bg-black text-white rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-neutral-800 transition-all"/g, 'className="px-10 py-5 bg-yellow-400 text-black hover:bg-yellow-500 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl transition-all"');

// Contact Form Submit Button
code = code.replace(/className="w-full py-5 bg-black text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-black-dark shadow-xl/g, 'className="w-full py-5 bg-yellow-400 text-black rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-yellow-500 shadow-xl');


// 3. Current Highlights & Structural Banners

// 8+ Professional Courses pill
code = code.replace(/<div className="bg-black px-6 py-3 rounded-full text-white text-sm font-black uppercase tracking-widest">/g, 
'<div className="bg-yellow-400 px-6 py-3 rounded-full text-black text-sm font-black uppercase tracking-widest shadow-lg">');

// Hero Bento Box - Updating copy based on "batch already started" instruction and making text yellow
code = code.replace(/className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-500"/g, 'className="text-yellow-400 mb-4 transform group-hover:scale-110 transition-transform duration-500"');
code = code.replace(/className="text-3xl font-black text-white uppercase tracking-tighter text-center">Fresh Batches<\/div>/g, 'className="text-3xl font-black text-yellow-400 uppercase tracking-tighter text-center">Daily Labs</div>');
code = code.replace(/className="text-\[10px\] font-black text-white uppercase tracking-\[0.2em\] mt-3 text-center">Admissions Now Open<\/div>/g, 'className="text-[10px] font-black text-yellow-400 uppercase tracking-[0.2em] mt-3 text-center">Hands-on Practice</div>');


fs.writeFileSync('src/App.tsx', code);
console.log("Yellow accent structure applied.");
