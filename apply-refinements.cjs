const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Hamburger menu icon to yellow
code = code.replace(/<button onClick=\{\(\) => setIsOpen\(!isOpen\)\} className="text-white">/g, '<button onClick={() => setIsOpen(!isOpen)} className="text-yellow-400 hover:text-yellow-500 transition-colors">');

// 2. Daily Labs Clock Icon to white
code = code.replace(/<Clock size=\{64\} className="text-yellow-400 mb-4 transform group-hover:scale-110 transition-transform duration-500" \/>/g, '<Clock size={64} className="text-white mb-4 transform group-hover:scale-110 transition-transform duration-500" />');

// 3. Our Campus / Al-Ameen floating badge text to white
code = code.replace(/<div className="text-\[10px\] font-black uppercase tracking-widest text-blue-900 mb-1">Our Campus<\/div>/g, '<div className="text-[10px] font-black uppercase tracking-widest text-white mb-1">Our Campus</div>');

// 4. Update the Hero introduction paragraph text
code = code.replace(/<p className="text-lg text-black mb-10 max-w-lg leading-relaxed font-bold opacity-80">(\s*)Join Shriyam Computer Classes in Vijayapur\. Master industrial tools, programming, and accounting with our expert-led curriculum\.(\s*)<\/p>/g, '<p className="text-lg text-black mb-10 max-w-lg leading-relaxed font-bold opacity-80">$1Step into the future with Vijayapur\'s premier tech institution. We provide comprehensive master programs and daily lab sessions to accelerate your digital career.$2</p>');

// 5. Course levels (Beginner, Intermediate, Advanced) to blue
code = code.replace(/Beginner: 'bg-black text-white '/g, "Beginner: 'bg-blue-950 text-white '");
code = code.replace(/Intermediate: 'bg-black text-white '/g, "Intermediate: 'bg-blue-950 text-white '");
code = code.replace(/Advanced: 'bg-black text-white '/g, "Advanced: 'bg-blue-950 text-white '");

// 6. Back window to top arrow button to yellow
code = code.replace(/className="fixed bottom-8 right-8 z-\[70\] w-14 h-14 bg-black text-white rounded-2xl shadow-2xl flex items-center justify-center hover:bg-black-dark transition-all group"/g, 'className="fixed bottom-8 right-8 z-[70] w-14 h-14 bg-yellow-400 text-black rounded-2xl shadow-2xl flex items-center justify-center hover:bg-yellow-500 transition-all group"');

// 7. Footer strings updates
code = code.replace(/<span className="text-xs font-black text-black uppercase tracking-\[0\.25em\]">Join The Community<\/span>/g, '<span className="text-xs font-black text-black uppercase tracking-[0.25em]">Connect With Us</span>');

code = code.replace(/© \{new Date\(\)\.getFullYear\(\)\} Shriyam Computer Classes Institute • Vijayapur/g, '© {new Date().getFullYear()} Shriyam Computer Classes • Empowering Digital Careers');


fs.writeFileSync('src/App.tsx', code);
console.log("Refinements applied");
