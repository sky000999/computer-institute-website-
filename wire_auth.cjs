const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf-8');

// Import AuthModal
code = code.replace(/import \{ COURSES, LOCATION, Course \} from '\.\/constants';/, "import { COURSES, LOCATION, Course } from './constants';\nimport { AuthModal } from './components/AuthModal';");

// Add showAuthModal state to Navbar and App
// Navbar needs to know about it. So we pass an openAuthModal prop.
code = code.replace(/const Navbar = \(\) => \{/, 'const Navbar = ({ onOpenAuth }: { onOpenAuth: () => void }) => {');
code = code.replace(/<Navbar \/>/, '<Navbar onOpenAuth={() => setShowAuthModal(true)} />');
code = code.replace(/const \[selectedCourse, setSelectedCourse\] = useState<Course \| null>\(null\);/, 'const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);\n  const [showAuthModal, setShowAuthModal] = useState(false);');

// Mount AuthModal
code = code.replace(/<Navbar onOpenAuth=\{\(\) => setShowAuthModal\(true\)\} \/>/, '<Navbar onOpenAuth={() => setShowAuthModal(true)} />\n      <AnimatePresence>\n        {showAuthModal && <AuthModal onClose={() => setShowAuthModal(false)} />}\n      </AnimatePresence>');

// Update the User buttons in Navbar to fire the prop
code = code.replace(/<button className="text-yellow-400 hover:text-yellow-500 transition-colors">\s*<User size=\{24\} \/>\s*<\/button>/g, '<button onClick={onOpenAuth} className="text-yellow-400 hover:text-yellow-500 transition-colors">\n     <User size={24} />\n  </button>');

fs.writeFileSync('src/App.tsx', code);
console.log('AuthModal wired successfully.');
