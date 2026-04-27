const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Navbar Updates
code = code.replace(/<nav className="fixed top-0 w-full z-50 bg-white border-b border-black backdrop-blur-md transition-colors duration-300">/g,
  '<nav className="fixed top-0 w-full z-50 bg-blue-950 border-b border-blue-900 backdrop-blur-md transition-colors duration-300">');

code = code.replace(/<div className="w-10 h-10 flex items-center justify-center text-black">/g,
  '<div className="w-10 h-10 flex items-center justify-center text-white">');

code = code.replace(/<span className="text-xl font-black text-black tracking-tighter uppercase leading-none transition-colors">/g,
  '<span className="text-xl font-black text-white tracking-tighter uppercase leading-none transition-colors">');

code = code.replace(/<span className="text-\[10px\] font-black text-black uppercase tracking-\[0.2em\] leading-none mt-1">/g,
  '<span className="text-[10px] font-black text-white uppercase tracking-[0.2em] leading-none mt-1 opacity-80">');

code = code.replace(/<div className="hidden md:flex items-center space-x-8 text-xs font-black text-black uppercase tracking-\[0.2em\] transition-colors">/g,
  '<div className="hidden md:flex items-center space-x-8 text-xs font-black text-white uppercase tracking-[0.2em] transition-colors">');

code = code.replace(/<a href="#home" className="hover:text-black transition-colors">Home<\/a>/g,
  '<a href="#home" className="hover:text-blue-200 transition-colors">Home</a>');
code = code.replace(/<a href="#courses" className="hover:text-black transition-colors">Courses<\/a>/g,
  '<a href="#courses" className="hover:text-blue-200 transition-colors">Courses</a>');
code = code.replace(/<a href="#about" className="hover:text-black transition-colors">About<\/a>/g,
  '<a href="#about" className="hover:text-blue-200 transition-colors">About</a>');
code = code.replace(/<a href="#contact" className="hover:text-black transition-colors">Contact<\/a>/g,
  '<a href="#contact" className="hover:text-blue-200 transition-colors">Contact</a>');

// For mobile menu icon
code = code.replace(/<button onClick=\{\(\) => setIsOpen\(!isOpen\)\} className="text-black">/g,
  '<button onClick={() => setIsOpen(!isOpen)} className="text-white">');


// 2. Sub-headings Updates
code = code.replace(/<div className="inline-flex items-center px-4 py-1.5 rounded-full bg-black text-black font-black text-\[10px\] uppercase tracking-widest mb-8 border border-white\/30">/g,
  '<div className="inline-flex items-center px-4 py-1.5 rounded-full bg-blue-950 text-white font-black text-[10px] uppercase tracking-widest mb-8 border border-blue-900">');

code = code.replace(/<p className="text-sm font-black uppercase tracking-\[0.3em\] text-black">Your Skills, Your Future, Your Commitment<\/p>/g,
  '<p className="text-sm font-black uppercase tracking-[0.3em] text-blue-900">Your Skills, Your Future, Your Commitment</p>');

// Update other tiny category headers to blue
code = code.replace(/className="text-xs font-black uppercase tracking-\[0.3em\] text-black/g,
  'className="text-xs font-black uppercase tracking-[0.3em] text-blue-900');
  
// Note: "Master Program" in modal
code = code.replace(/<h4 className="text-gray-400 font-black uppercase tracking-widest text-xs mb-4">/g,
  '<h4 className="text-blue-900 font-black uppercase tracking-widest text-xs mb-4">');

// 3. Icon Backgrounds
// Course Modal main Icon
code = code.replace(/<div className="w-16 h-16 bg-white\/10 rounded-3xl flex items-center justify-center mb-8 shadow-xl">/g,
  '<div className="w-16 h-16 bg-blue-950 rounded-3xl flex items-center justify-center mb-8 shadow-xl text-white">');

// Course Card Icon
code = code.replace(/<div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center group-hover:bg-black group-hover:text-white transition-colors text-white ">/g,
  '<div className="w-12 h-12 bg-blue-950 rounded-2xl flex items-center justify-center group-hover:bg-blue-900 transition-colors text-white ">');

// Pop-up Benefits Check Icon
code = code.replace(/<div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-black shrink-0 transition-all">/g,
  '<div className="w-8 h-8 rounded-full bg-blue-950 flex items-center justify-center text-white shrink-0 transition-all">');

// Floating location pin in Hero
code = code.replace(/<div className="w-12 h-12 bg-black rounded-2xl flex items-center justify-center text-white shrink-0">/g,
  '<div className="w-12 h-12 bg-blue-950 rounded-2xl flex items-center justify-center text-white shrink-0">');

// About Feature Icons
code = code.replace(/<div className="w-16 h-16 bg-black rounded-3xl flex items-center justify-center text-black mb-8">/g,
  '<div className="w-16 h-16 bg-blue-950 rounded-3xl flex items-center justify-center text-white mb-8">');
// Since they were all just wiped to `bg-black text-black` during cleanup, I should just map the generic class if present
code = code.replace(/className="text-black mb-6"/g, 'className="text-blue-900 mb-6"');

// Fix the location block "Our Campus" text
code = code.replace(/<div className="text-\[10px\] font-black uppercase tracking-widest text-black mb-1">Our Campus<\/div>/g,
  '<div className="text-[10px] font-black uppercase tracking-widest text-blue-900 mb-1">Our Campus</div>');

fs.writeFileSync('src/App.tsx', code);
console.log("Blue structured applied.");
