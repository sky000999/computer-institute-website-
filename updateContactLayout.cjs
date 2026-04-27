const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// 1. Footer text sizing and bolding
code = code.replace(/<span className="text-xs font-black text-black uppercase tracking-\[0\.25em\]">Connect With Us<\/span>/g, '<span className="text-sm font-black text-black uppercase tracking-[0.25em]">Connect With Us</span>');

code = code.replace(/<p className="text-\[10px\] font-black text-black tracking-\[0\.2em\] text-center uppercase">/g, '<p className="text-xs md:text-sm font-black text-black tracking-[0.2em] text-center uppercase">');

// 2. WhatsApp custom Icon
// Let's add a custom SVG for WhatsApp
const whatsappIcon = `const WhatsAppIcon = ({ size = 24, className = "" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" className={className} fill="currentColor" xmlns="http://www.w3.org/2000/svg">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
  </svg>
);
`;
code = code.replace(/const Navbar = \(\) => {/, whatsappIcon + '\nconst Navbar = () => {');

// Replace MessageCircle with WhatsAppIcon in footer
code = code.replace(/<MessageCircle size=\{24\} \/>/g, '<WhatsAppIcon size={24} />');

// 3. Update formData state types
// From: course: '', To: courses: [],
code = code.replace(/course:\s*'',/g, 'courses: [],');

// If there's an interface or literal type definition for formData... in React useState it's inferred. Wait, if it has `courses: []` it infers `never[]`.
code = code.replace(/const \[formData, setFormData\] = useState\(\{/, 'const [formData, setFormData] = useState<{name: string, email: string, courses: string[], message: string}>({');

// 4. Update Validation Logic
code = code.replace(/if \(!formData\.course \|\| formData\.course === 'Select Course Interest'\) \{\s*newErrors\.course = 'Please select a course';\s*\}/g,
  `if (formData.courses.length === 0) {
    newErrors.courses = 'Please select at least one course';
  }`);

// 5. Add custom handler
const customHandler = `
  const handleCheckboxChange = (courseTitle: string) => {
    setFormData(prev => {
      const courses = prev.courses.includes(courseTitle)
        ? prev.courses.filter(c => c !== courseTitle)
        : [...prev.courses, courseTitle];
      return { ...prev, courses };
    });
    if (errors.courses) {
      setErrors(prev => {
        const next = { ...prev };
        delete next.courses;
        return next;
      });
    }
  };
`;
code = code.replace(/const handleInputChange = \(e:/, customHandler + '\n  const handleInputChange = (e:');

// 6. Textarea placeholder
code = code.replace(/placeholder="Your Inquiry..."/g, 'placeholder="Your inquiry / want admission / type want to join class..."');

// 7. Form courses select element -> Checkbox grid
const replaceSelect = `<div className="space-y-1">
 <select 
 name="course"
 value={formData.course}
 onChange={handleInputChange}
 className={\`w-full p-4 bg-white rounded-2xl border-2 focus:border-black focus:bg-white :bg-black outline-none transition-all font-bold text-sm appearance-none text-black \$\{errors.course ? 'border-red-400 ' : 'border-black'}\`}
 >
 <option className=" text-black">Select Course Interest</option>
 {COURSES.map((c: Course) => <option key={c.id} value={c.title} className=" text-black">{c.title}</option>)}
 </select>
 {errors.course && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest pl-2">{errors.course}</p>}
 </div>`.replace(/\s+/g, ' '); // normalize to avoid whitespace issues

const replaceSelectRegEx = /<div className="space-y-1">\s*<select[\s\S]*?<\/select>\s*\{errors\.course && <p[\s\S]*?<\/p>\}\s*<\/div>/g;

const newCheckboxes = `<div className="space-y-3">
  <p className="text-white font-bold text-sm uppercase tracking-widest">Select Course Interests:</p>
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {COURSES.map(c => (
      <label key={c.id} className="flex items-center gap-3 text-white font-bold text-sm cursor-pointer border border-white/20 p-3 rounded-xl hover:bg-white/10 transition-colors">
        <input 
          type="checkbox" 
          checked={formData.courses.includes(c.title)}
          onChange={() => handleCheckboxChange(c.title)}
          className="w-5 h-5 accent-yellow-400 rounded-sm cursor-pointer"
        />
        <span className="truncate">{c.title}</span>
      </label>
    ))}
  </div>
  {errors.courses && <p className="text-[10px] font-black text-red-500 uppercase tracking-widest pl-2">{errors.courses}</p>}
</div>`;
code = code.replace(replaceSelectRegEx, newCheckboxes);


// 8. Move and Restyle the Headquarters / Contact Details
const oldDetailsLayout = `<div className="space-y-12">
 <div className="flex gap-8 items-start">
 <div className="p-5 bg-blue-950 rounded-2xl text-white shrink-0">
 <MapPin size={28} />
 </div>
 <div>
 <h4 className="text-lg font-black uppercase tracking-tight mb-2 text-black transition-colors">Headquarters</h4>
 <p className="text-black font-medium transition-colors">{LOCATION.address}</p>
 </div>
 </div>

 <div className="flex gap-8 items-start">
 <div className="p-5 bg-blue-950 rounded-2xl text-white shrink-0">
 <Phone size={28} />
 </div>
 <div>
 <h4 className="text-lg font-black uppercase tracking-tight mb-2 text-black transition-colors">Contact Line</h4>
 <p className="text-black font-medium transition-colors">{LOCATION.phones.join(' / ')}</p>
 </div>
 </div>
 </div>`;

const oldDetailsRegEx = /<div className="space-y-12">\s*<div className="flex gap-8 items-start">[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>/g;
code = code.replace(oldDetailsRegEx, ''); // remove it from the left column

// add it below the form inside the right column block
const appendBelowForm = `<div className="mt-12 space-y-8">
  <div className="bg-black text-white p-8 md:p-10 rounded-[2.5rem] shadow-xl border-2 border-black flex flex-col gap-8">
    
    <div className="flex gap-6 items-start">
      <div className="p-4 bg-yellow-400 rounded-2xl text-black shrink-0 shadow-lg">
         <MapPin size={28} />
      </div>
      <div>
         <h4 className="text-xl font-black uppercase tracking-tight mb-3 text-white">Headquarters</h4>
         <p className="text-white font-black leading-relaxed">{LOCATION.address}</p>
      </div>
    </div>
    
    <div className="flex gap-6 items-start">
      <div className="p-4 bg-yellow-400 rounded-2xl text-black shrink-0 shadow-lg">
         <Phone size={28} />
      </div>
      <div>
         <h4 className="text-xl font-black uppercase tracking-tight mb-3 text-white">Contact Line</h4>
         <p className="text-white font-black text-xl tracking-wider">{LOCATION.phones.join(' / ')}</p>
      </div>
    </div>

  </div>
</div>`;
code = code.replace(/<\/form>\s*\)\}\s*<\/div>/g, '</form>)}</div>\n' + appendBelowForm);

fs.writeFileSync('src/App.tsx', code);
console.log("App script run ok");
