const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. WhatsApp Redirect Logic Replace
const newHandleSubmit = `const handleSubmit = (e: React.FormEvent) => {
 e.preventDefault();
 if (validateForm()) {
 setIsSubmitting(true);
 const text = \`*New Admission Inquiry*\\n\\n*Name:* \${formData.name}\\n*Email:* \${formData.email}\\n*Courses Interested:* \${formData.courses.join(', ')}\\n*Message:* \${formData.message}\`;
 const encodedText = encodeURIComponent(text);
 window.open(\`https://wa.me/8431837778?text=\${encodedText}\`, '_blank');
 setTimeout(() => {
 setIsSubmitting(false);
 setIsSuccess(true);
 setFormData({ name: '', email: '', courses: [], message: '' });
 setTimeout(() => setIsSuccess(false), 5000);
 }, 1500);
 }
 };`;

code = code.replace(/const handleSubmit = \(e: React\.FormEvent\) => \{[\s\S]*?setTimeout\(\(\) => setIsSuccess\(false\), 5000\);\s*\}, 1500\);\s*\}\s*\};/, newHandleSubmit);


// 2. Add Search State inside App() before formData
const searchState = `const [searchQuery, setSearchQuery] = useState('');
  const filteredCourses = COURSES.filter(c => 
    c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    c.description.toLowerCase().includes(searchQuery.toLowerCase())
  );`;

code = code.replace(/const \[selectedCourse, setSelectedCourse\] = useState<Course \| null>\(null\);/, searchState + '\n const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);');

// 3. Inject Search UI below Curriculum Header
const coursesHeaderRes = `<div className="max-w-xl">
 <h2 className="text-5xl font-black text-black tracking-tighter mb-6 uppercase">Our Specialized <span className="bg-black text-white px-3 py-1 -rotate-2 inline-block">Curriculum</span></h2>`;
 
const searchUI = `<div className="w-full">
    <input 
      type="text"
      placeholder="Search courses by name or keywords..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
      className="w-full p-4 bg-neutral-100 rounded-2xl border-2 border-black focus:border-yellow-400 focus:bg-white outline-none transition-all font-bold text-sm text-black"
    />
  </div>`;
code = code.replace(/<p className="text-black leading-relaxed font-bold">([\s\S]*?)<\/p>\s*<\/div>\s*<\/div>\s*<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">/, `<p className="text-black leading-relaxed font-bold">$1</p>${searchUI}</div></div><div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">`);

// Replace COURSES.map to filteredCourses.map
code = code.replace(/\{COURSES\.map\(\(course\) => \(/, '{filteredCourses.map((course) => (');
code = code.replace(/\{COURSES\.map\(c => \(/, '{COURSES.map(c => ('); // Keep the checkbox options mapping all courses

// Wait, the courses section specifically has:
// {COURSES.map((course) => (
// Let's replace ONLY the one rendering the cards:
// `<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
//  {COURSES.map((course) => (`

code = code.replace(/<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">\s*\{COURSES\.map\(\(course\) => \(/, '<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">\n {filteredCourses.map((course) => (');

// 4. Slogan swap in header
code = code.replace(/⭐ Comprehensive Computer Training & Daily Lab Practice/g, "⭐ Your Skills, Your Future, Your Commitment");

// 5. Fixing spacing (py-32 -> py-16) and (gap-20 -> gap-10 lg:gap-14)
code = code.replace(/className="py-32 bg-white px-4 md:px-10 transition-colors duration-300 border-t border-black"/g, 'className="py-16 bg-white px-4 md:px-10 transition-colors duration-300 border-t border-black"');
code = code.replace(/<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20">/g, '<div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-14">');

// 6. Replace Footer text, add designer IG, remove computer icon
// Old Footer Computer icon:
code = code.replace(/<div className="w-10 h-10 bg-black rounded-lg flex items-center justify-center text-white transition-colors">\s*<Monitor size=\{20\} className="stroke-\[3\]" \/>\s*<\/div>/g, '');
// Replace Copyright copy
code = code.replace(/© \{new Date\(\)\.getFullYear\(\)\} Shriyam Computer Classes • Empowering Digital Careers/g, '© {new Date().getFullYear()} Shriyam Computer Classes • Empowering Digital Careers<br /><span className="text-[10px] mt-2 block">Designed by <a href="https://www.instagram.com/akashvp0549" target="_blank" rel="noopener noreferrer" className="text-blue-900 border-b border-blue-900 hover:text-yellow-500 hover:border-yellow-500 transition-colors">akashvp0549</a></span>');

fs.writeFileSync('src/App.tsx', code);
console.log('Script ran ok');
