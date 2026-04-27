const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Ensure User icon is imported from lucide-react if not already
if (!code.includes('User,')) {
    code = code.replace(/lucide-react';/, " User,\nShoppingCart,\n} from 'lucide-react';");
}

// Add state for phone menu
if (!code.includes('showPhoneMenu')) {
    code = code.replace(/const \[isOpen, setIsOpen\] = useState\(false\);/, "const [isOpen, setIsOpen] = useState(false);\n  const [showPhoneMenu, setShowPhoneMenu] = useState(false);");
}

// Construct the new Action Group matching the specs
const mobileActionGroup = `
  <div className="md:hidden flex items-center space-x-5 relative">
  <button className="text-yellow-400 hover:text-yellow-500 transition-colors">
     <User size={24} />
  </button>
  <button onClick={() => setShowPhoneMenu(!showPhoneMenu)} className="text-yellow-400 hover:text-yellow-500 transition-colors">
     <Phone size={24} />
  </button>
  <AnimatePresence>
     {showPhoneMenu && (
       <motion.div 
         initial={{ opacity: 0, y: 10, scale: 0.95 }}
         animate={{ opacity: 1, y: 0, scale: 1 }}
         exit={{ opacity: 0, y: 10, scale: 0.95 }}
         className="absolute right-12 top-full mt-4 w-48 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col border border-neutral-100"
       >
         <div className="px-4 py-3 bg-neutral-50 border-b border-neutral-100">
             <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Call Us Directly</p>
         </div>
         <a href="tel:8431837778" className="px-4 py-4 text-sm font-black text-black hover:bg-yellow-400 hover:text-black transition-colors flex items-center gap-3 border-b border-neutral-100">
             <Phone size={14} />
             8431837778
         </a>
         <a href="tel:9632437986" className="px-4 py-4 text-sm font-black text-black hover:bg-yellow-400 hover:text-black transition-colors flex items-center gap-3">
             <Phone size={14} />
             9632437986
         </a>
       </motion.div>
     )}
  </AnimatePresence>
  <button onClick={() => setIsOpen(!isOpen)} className="text-yellow-400 hover:text-yellow-500 transition-colors ml-2">
     {isOpen ? <X size={28} /> : <Menu size={28} />}
  </button>
  </div>`;

// Construct desktop action group
const desktopActionGroup = `
  <div className="hidden md:flex items-center space-x-6 relative">
  <button onClick={() => setShowPhoneMenu(!showPhoneMenu)} className="text-yellow-400 hover:text-yellow-500 transition-colors">
     <Phone size={24} />
  </button>
  <button className="text-yellow-400 hover:text-yellow-500 transition-colors">
     <User size={24} />
  </button>
  <AnimatePresence>
     {showPhoneMenu && (
       <motion.div 
         initial={{ opacity: 0, y: 10, scale: 0.95 }}
         animate={{ opacity: 1, y: 0, scale: 1 }}
         exit={{ opacity: 0, y: 10, scale: 0.95 }}
         className="absolute right-40 top-full mt-2 w-48 bg-white rounded-2xl shadow-2xl overflow-hidden z-50 flex flex-col border border-neutral-100"
       >
         <div className="px-4 py-3 bg-neutral-50 border-b border-neutral-100">
             <p className="text-[10px] font-black uppercase tracking-widest text-neutral-500">Call Us Directly</p>
         </div>
         <a href="tel:8431837778" className="px-4 py-4 text-sm font-black text-black hover:bg-yellow-400 hover:text-black transition-colors flex items-center gap-3 border-b border-neutral-100">
             <Phone size={14} />
             8431837778
         </a>
         <a href="tel:9632437986" className="px-4 py-4 text-sm font-black text-black hover:bg-yellow-400 hover:text-black transition-colors flex items-center gap-3">
             <Phone size={14} />
             9632437986
         </a>
       </motion.div>
     )}
  </AnimatePresence>
  <a 
  href="#contact"
  className="bg-yellow-400 text-black shadow-lg hover:bg-yellow-500 px-10 py-4 rounded-full font-black text-xs hover:bg-black-dark shadow-2xl transition-all uppercase tracking-widest"
  >
  ENROLL NOW
  </a>
  </div>`;

// Replace groups
code = code.replace(/<div className="hidden md:flex items-center space-x-6">[\s\S]*?<\/div>\s*<div className="md:hidden flex items-center space-x-4">[\s\S]*?<\/div>/, desktopActionGroup + '\n\n  ' + mobileActionGroup);

fs.writeFileSync('src/App.tsx', code);
console.log('Action menus added ok');
