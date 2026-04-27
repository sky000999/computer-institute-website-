const fs = require('fs');

let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Remove searchQuery state
code = code.replace(/const \[searchQuery, setSearchQuery\] = useState\(''\);\s*/g, '');
code = code.replace(/const \[debouncedSearchQuery, setDebouncedSearchQuery\] = useState\(''\);\s*useEffect\(\(\) => \{\s*const timer = setTimeout\(\(\) => setDebouncedSearchQuery\(searchQuery\), 300\);\s*return \(\) => clearTimeout\(timer\);\s*\}, \[searchQuery\]\);\s*const filteredCourses = COURSES\.filter\(c =>\s*c\.title\.toLowerCase\(\)\.includes\(debouncedSearchQuery\.toLowerCase\(\)\) \|\|\s*c\.description\.toLowerCase\(\)\.includes\(debouncedSearchQuery\.toLowerCase\(\)\)\s*\);\s*/g, '');

// 2. Adjust input area out of Courses UI
code = code.replace(/<div className="w-full mt-10 mb-2">\s*<input[^>]*\/>\s*<\/div>/g, '');

// 3. Swap filteredCourses with COURSES
code = code.replace(/\{filteredCourses\.map/g, '{COURSES.map');

// 4. Update CourseModal left div to md:w-[30%]
code = code.replace(/<div className="bg-black p-12 text-white md:max-w-xs flex flex-col justify-between">/g, '<div className="bg-black p-12 text-white md:w-[30%] flex-shrink-0 flex flex-col justify-between">');

// 5. Update footer icons colors to match above 
// First instance of Contact map pin
code = code.replace(/<div className="p-4 bg-blue-400 rounded-2xl text-black shrink-0 shadow-lg">/g, '<div className="w-14 h-14 bg-blue-950 rounded-[1.2rem] flex items-center justify-center text-yellow-400 shrink-0">');

// 6. Update author text color akashvp0549
code = code.replace(/<a href="https:\/\/www\.instagram\.com\/akashvp0549" target="_blank" rel="noopener noreferrer" className="text-blue-900 border-b border-blue-900 hover:text-yellow-500 hover:border-yellow-500 transition-colors">/g, '<a href="https://www.instagram.com/akashvp0549" target="_blank" rel="noopener noreferrer" className="text-yellow-400 border-b border-yellow-400 hover:text-yellow-500 hover:border-yellow-500 transition-colors">');

// 7. Re-add Top Slogan just inside the App return 
if (!code.includes('Your Skills, Your Future, Your Commitment')) {
  code = code.replace(/<div className="min-h-screen font-sans bg-white text-black transition-colors duration-300">/, 
    '<div className="bg-yellow-400 py-2.5 text-center text-[10px] sm:text-xs font-black text-black uppercase tracking-[0.2em] relative z-[60] border-b border-black">YOUR SKILLS, YOUR FUTURE, YOUR COMMITMENT</div>\n <div className="min-h-screen font-sans bg-white text-black transition-colors duration-300">');
}

// 8. Fix Navbar top position because of the newly added slogan bar
code = code.replace(/<nav className={`fixed w-full z-50 transition-all duration-300 \${scrolled \? 'bg-blue-950\/95 backdrop-blur-md py-4 shadow-xl' : 'bg-blue-950 py-6 border-b border-white\/10'}`}/g, 
  '<nav className={`absolute w-full z-50 transition-all duration-300 top-10 md:top-10 bg-blue-950 py-6 border-b border-white/10`}');

fs.writeFileSync('src/App.tsx', code);
console.log('App.tsx transformed successfully!');
