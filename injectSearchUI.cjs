const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

const searchInsertion = `<div className="w-full mt-10 mb-2">
    <input 
      type="text"
      placeholder="Search courses by name or keywords..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="w-full p-4 bg-white rounded-2xl border-2 border-black focus:border-yellow-400 outline-none transition-all font-bold text-sm text-black shadow-sm"
    />
  </div>`;
  
// I'll replace the text underneath "Curriculum"
code = code.replace(/<p className="text-black font-bold leading-relaxed">\s*Industry-relevant programs designed for immediate career growth and digital proficiency\.\s*<\/p>/, '<p className="text-black font-bold leading-relaxed">Industry-relevant programs designed for immediate career growth and digital proficiency.</p>' + searchInsertion);

// And I'll modify the map
code = code.replace(/\{COURSES\.map\(\(course, idx\) => \(/, '{filteredCourses.map((course, idx) => (');

fs.writeFileSync('src/App.tsx', code);
console.log('Search UI injected securely.');
