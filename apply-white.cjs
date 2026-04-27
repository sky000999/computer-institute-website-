const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Update the main App shell to white
code = code.replace(/<div className=\{\`min-h-screen font-sans \$\{isDark \? 'dark bg-black' : 'bg-black'\} transition-colors duration-300\`\}>/g, 
  "<div className={`min-h-screen font-sans ${isDark ? 'dark bg-black' : 'bg-[#fcfcfc] text-black'} transition-colors duration-300`}>");

// 2. Sections to transparent, letting the body background show through (or explicit white)
code = code.replace(/<section id="home" className="pt-44 pb-20 px-4 md:px-10 lg:px-10 overflow-hidden relative bg-black dark:bg-black transition-colors">/g,
  '<section id="home" className="pt-44 pb-20 px-4 md:px-10 lg:px-10 overflow-hidden relative bg-[#fcfcfc] dark:bg-black transition-colors">');

code = code.replace(/<section id="courses" className="py-32 bg-black dark:bg-black transition-colors duration-300">/g,
  '<section id="courses" className="py-32 bg-[#fafafa] dark:bg-black transition-colors duration-300 border-t border-gray-100">');

code = code.replace(/<section id="about" className="py-32 bg-black dark:bg-black relative overflow-hidden transition-colors duration-300">/g,
  '<section id="about" className="py-32 bg-[#fcfcfc] dark:bg-black relative overflow-hidden transition-colors duration-300 border-t border-gray-100">');

code = code.replace(/<section id="contact" className="py-32 bg-black dark:bg-black px-4 md:px-10 transition-colors duration-300">/g,
  '<section id="contact" className="py-32 bg-[#fafafa] dark:bg-black px-4 md:px-10 transition-colors duration-300 border-t border-gray-100">');

// Footer
code = code.replace(/<footer className="bg-black dark:bg-black py-20 px-4 md:px-10 border-t border-white\/5 transition-colors duration-300">/g,
  '<footer className="bg-[#fcfcfc] dark:bg-black py-20 px-4 md:px-10 border-t border-gray-200 transition-colors duration-300">');

// Nav
code = code.replace(/<nav className="fixed top-0 w-full z-50 bg-black dark:bg-black border-b border-white\/5 backdrop-blur-md transition-colors duration-300">/g,
  '<nav className="fixed top-0 w-full z-50 bg-[#fcfcfc]/90 dark:bg-black border-b border-gray-200 backdrop-blur-md transition-colors duration-300">');

// Fix global headings specifically in those sections
code = code.replace(/text-white dark:text-white tracking-tighter/g, 'text-black dark:text-white tracking-tighter');
code = code.replace(/text-white\/60 dark:text-white\/60/g, 'text-gray-600 dark:text-white/60');
code = code.replace(/text-gray-300/g, 'text-gray-500'); // the "Future." span and smaller labels

// Course cards need to stay black. Let's find course card background.
// It's currently `<div key={course.id} onClick={onClick} className="bg-black dark:bg-black dark:border-white/10 p-8 rounded-[2.5rem] border-2 border-white/10 flex flex-col justify-between hover:border-white/20 transition-all group h-full shadow-sm cursor-pointer hover:shadow-2xl">`
// Change the light gray border to pure black border for a better contrast on white bg, and keep text white inside.
code = code.replace(/border-white\/10 flex flex-col justify-between hover:border-white\/20/g, 
  'border-black flex flex-col justify-between hover:border-neutral-700 bg-black text-white');

// "Our Specialized Curriculum" heading
code = code.replace(/text-black dark:text-white tracking-tighter mb-6/g, 'text-black dark:text-white tracking-tighter mb-6');

// About section items
code = code.replace(/<h4 className="text-2xl font-black uppercase tracking-tight mb-2">/g, '<h4 className="text-2xl font-black uppercase tracking-tight mb-2 text-white">');
// Since about points are `bg-black`, they can keep `text-white`.
code = code.replace(/<div className="bg-black dark:bg-white\/5 p-8 md:p-10 rounded-\[2rem\] md:rounded-\[2\.5rem\] text-white shadow-xl/g,
'<div className="bg-black dark:bg-white/5 p-8 md:p-10 rounded-[2rem] md:rounded-[2.5rem] text-white shadow-xl');

// Contact section inputs
code = code.replace(/class="w-full p-4 bg-black dark:bg-white\/5 rounded-2xl border-2/g, 'class="w-full p-4 bg-white dark:bg-white/5 rounded-2xl border-2 border-gray-200 text-black');

// Update other instances of text-white inside black that got wiped?
code = code.replace(/text-4xl md:text-5xl font-black mb-8 leading-none tracking-tight/g, 'text-4xl md:text-5xl font-black mb-8 leading-none tracking-tight text-white');
code = code.replace(/text-3xl sm:text-4xl lg:text-5xl font-black mb-6 uppercase tracking-tighter/g, 'text-3xl sm:text-4xl lg:text-5xl font-black mb-6 uppercase tracking-tighter text-black');

fs.writeFileSync('src/App.tsx', code);
console.log("Canvas to white updated");
