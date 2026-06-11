import React, { useState } from 'react';
import { Course, LOCATION } from './constants';
import { Phone, User, Monitor, Home, BookOpen, MapPin, Share2, ArrowUp, Globe } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// Components
import { HomeTab } from './components/HomeTab';
import { CoursesTab } from './components/CoursesTab';
import { ContactTab } from './components/ContactTab';
import { ProfileTab } from './components/ProfileTab';
import { CourseDetailsTab } from './components/CourseDetailsTab';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setShowSplash(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const [activeTab, setActiveTab] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [scrolled, setScrolled] = useState(false);
  
  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [cart, setCart] = useState<string[]>(() => {
    const saved = localStorage.getItem('shriyam_cart');
    return saved ? JSON.parse(saved) : [];
  });
  const [isAuth, setIsAuth] = useState(() => {
    return localStorage.getItem('shriyam_auth') === 'true';
  });
  const [user, setUser] = useState<{name: string, email: string} | null>(() => {
    const saved = localStorage.getItem('shriyam_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [showCallMenu, setShowCallMenu] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark' | 'system'>(() => {
    return (localStorage.getItem('shriyam_theme') as any) || 'system';
  });
  const [showExitConfirm, setShowExitConfirm] = useState(false);

  // Persistence effects
  React.useEffect(() => {
    localStorage.setItem('shriyam_cart', JSON.stringify(cart));
  }, [cart]);

  React.useEffect(() => {
    localStorage.setItem('shriyam_auth', isAuth.toString());
  }, [isAuth]);

  React.useEffect(() => {
    if (user) {
      localStorage.setItem('shriyam_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('shriyam_user');
    }
  }, [user]);

  React.useEffect(() => {
    localStorage.setItem('shriyam_theme', theme);
  }, [theme]);

  const addToCart = (courseId: string) => {
    if (!cart.includes(courseId)) {
      setCart([...cart, courseId]);
    }
  };

  const removeFromCart = (courseId: string) => {
    setCart(cart.filter(id => id !== courseId));
  };

  const isDark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);

  // Modal and Exit navigation handling
  React.useEffect(() => {
    // Initial state to handle back button
    window.history.pushState({ app: 'main' }, '');
    
    const handlePopState = (e: PopStateEvent) => {
      if (selectedCourse) {
        setSelectedCourse(null);
        // Recover history state so next back triggers exit confirm
        window.history.pushState({ app: 'main' }, '');
      } else {
        setShowExitConfirm(true);
        // Prevent immediate exit
        window.history.pushState({ app: 'main' }, '');
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [selectedCourse]);

  const TopBar = () => (
    <div className={`${isDark ? 'bg-[#0f172a]' : 'bg-[#1e3264]'} sticky top-0 z-30 shadow-sm relative pt-safe-top transition-all duration-300 ${scrolled ? 'py-1' : 'py-0'}`}>
      <div className={`bg-[#b8860b] py-1.5 text-center text-[10px] sm:text-xs font-black text-white uppercase tracking-widest transition-all duration-300 overflow-hidden ${scrolled ? 'hidden' : 'block'}`}>
        <div className="animate-marquee whitespace-nowrap inline-block w-full text-center">
          YOUR SKILLS · YOUR FUTURE · YOUR COMMITMENT
        </div>
      </div>
      <div className={`flex justify-between items-center px-4 py-4 w-full max-w-7xl mx-auto ${isDark ? 'bg-slate-900 border-b border-slate-800' : 'bg-white'} transition-all duration-300 ${scrolled ? 'py-2' : 'py-4'}`}>
        <a href="https://www.instagram.com/shriyam_computer_classes?igsh=ejFzMDNsaG0zNGo=" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 sm:gap-4 shrink-0 group active:scale-95 transition-transform overflow-hidden mr-2">
          <div className={`bg-white rounded-full shrink-0 flex items-center justify-center shadow-lg transition-all duration-300 relative overflow-hidden ${scrolled ? 'w-10 h-10' : 'w-12 h-12 sm:w-16 sm:h-16'}`}>
             <img src="/logo.png" alt="Shriyam Logo" className="w-full h-full object-contain" />
          </div>
          <div className={`min-w-0 transition-all duration-300 ${scrolled ? 'scale-90' : 'scale-100'}`}>
            <h1 className={`text-xl sm:text-3xl font-black uppercase leading-none tracking-tight -mb-0.5 sm:-mb-1 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Shriyam</h1>
            <p className="text-[9px] sm:text-[12px] font-bold text-gray-400 uppercase tracking-widest leading-none whitespace-nowrap">Computer Institute</p>
          </div>
        </a>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 relative">
          <div className="relative">
            <button 
              onClick={() => setShowCallMenu(!showCallMenu)}
              className="bg-yellow-400 text-[#1e3264] px-3 sm:px-4 py-2 flex items-center gap-2 rounded-full font-black text-[10px] tracking-wider uppercase active:scale-95 transition-transform shadow-sm shadow-yellow-400/20"
            >
              <Phone size={14} className="stroke-[2.5]" /> <span className="hidden sm:inline">Call us</span>
            </button>
            <AnimatePresence>
              {showCallMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className={`absolute top-12 right-0 border shadow-xl rounded-2xl w-48 overflow-hidden z-50 flex flex-col ${isDark ? 'bg-slate-800 border-slate-700 shadow-2xl' : 'bg-white border-gray-100'}`}
                >
                  {LOCATION.phones.map((phone, idx) => (
                    <a 
                      key={phone} 
                      href={`tel:${phone}`}
                      onClick={() => setShowCallMenu(false)}
                      className={`px-4 py-3 text-sm font-bold flex items-center justify-between transition-colors ${idx !== 0 ? (isDark ? 'border-t border-slate-700' : 'border-t border-gray-100') : ''} ${isDark ? 'text-white hover:bg-slate-700' : 'text-[#1e3264] hover:bg-gray-50'}`}
                    >
                      <span>+91 {phone}</span>
                      <Phone size={14} className="text-gray-400" />
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <button 
            onClick={() => {
              const shareData = {
                title: 'Shriyam Computer Institute',
                text: 'Shriyam Computer Institute\n\nJoin the best professional computer courses at Shriyam Computer Institute. Professional training with 100% practicals!',
                url: window.location.origin
              };
              if (navigator.share) {
                navigator.share(shareData).catch((err) => {
                  if (err.name !== 'AbortError') console.error(err);
                });
              } else {
                prompt('Share link:', shareData.url);
              }
            }}
            className={`w-10 h-10 rounded-full border flex items-center justify-center active:scale-95 transition-transform shrink-0 outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-yellow-400' : 'bg-white border-black text-yellow-500'}`}
          >
            <Share2 size={20} />
          </button>
          <button onClick={() => setActiveTab('profile')} className={`w-10 h-10 rounded-full border flex items-center justify-center relative active:scale-95 transition-transform shrink-0 outline-none ${isDark ? 'bg-slate-800 border-slate-700 text-yellow-400' : 'bg-white border-black text-yellow-500'}`}>
            <User size={20} className="text-yellow-500" />
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white w-4 h-4 rounded-full text-[10px] flex items-center justify-center font-bold">
                {cart.length}
              </span>
            )}
          </button>
        </div>
      </div>
    </div>
  );

  if (showSplash) {
    return (
      <motion.div 
        initial={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className={`fixed inset-0 z-[200] flex flex-col items-center justify-center ${isDark ? 'bg-slate-950' : 'bg-[#1e3264]'}`}
      >
        <motion.div
           initial={{ scale: 0.8, opacity: 0 }}
           animate={{ scale: 1, opacity: 1 }}
           transition={{ duration: 0.5, ease: "easeOut" }}
           className="text-center"
        >
          <div className="w-24 h-24 mx-auto bg-white rounded-full flex items-center justify-center mb-6 shadow-2xl relative overflow-hidden">
             <img src="/logo.png" alt="Shriyam Logo" className="w-full h-full object-contain" />
          </div>
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <h1 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight mb-2">Shriyam</h1>
            <p className="text-yellow-400 font-bold uppercase tracking-[0.3em] text-xs">Computer Institute</p>
          </motion.div>
        </motion.div>
      </motion.div>
    );
  }

  return (
    <div className={`${isDark ? 'bg-slate-950 text-slate-100' : 'bg-[#fafafa] text-slate-800'} min-h-[100dvh] font-sans flex flex-col overflow-x-hidden relative`}>
       {/* Main App Container */}
       <TopBar />
       
       <main className="flex-1 overflow-x-hidden pb-32 max-w-7xl mx-auto w-full">
         {activeTab === 'home' && <HomeTab onSelectCourse={setSelectedCourse} onNavigate={setActiveTab} isDark={isDark} cart={cart} />}
         {activeTab === 'courses' && <CoursesTab onSelectCourse={setSelectedCourse} isDark={isDark} cart={cart} />}
         {activeTab === 'contact' && <ContactTab isDark={isDark} cart={cart} />}
         {activeTab === 'profile' && (
           <ProfileTab 
             isAuth={isAuth} 
             setIsAuth={setIsAuth} 
             user={user}
             setUser={setUser}
             cart={cart} 
             removeFromCart={removeFromCart} 
             theme={theme}
             setTheme={setTheme}
             isDark={isDark}
             onNavigate={setActiveTab}
           />
         )}
         {activeTab === 'about' && (
           <div className="px-4 py-8">
             {/* About Section content will be implemented here or in a separate component */}
           </div>
         )}
       </main>

       {/* Course Details Modal */}
       <AnimatePresence>
         {selectedCourse && (
           <CourseDetailsTab 
             course={selectedCourse} 
             onClose={() => setSelectedCourse(null)} 
             onAddToCart={() => addToCart(selectedCourse.id)}
             isInCart={cart.includes(selectedCourse.id)}
             isDark={isDark}
           />
         )}
       </AnimatePresence>

       {/* Bottom Navigation */}
       {!selectedCourse && (
         <div className={`fixed sm:absolute bottom-0 w-full sm:w-[calc(100%-2px)] border-t flex justify-around py-3 px-2 z-40 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-4px_10px_rgba(0,0,0,0.05)] ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>

            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1.5 w-16 ${activeTab === 'home' ? (isDark ? 'text-white' : 'text-[#1e3264]') : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'home' ? 'bg-yellow-400 text-[#1e3264]' : ''}`}>
                 <Home size={20} className={activeTab === 'home' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Home</span>
            </button>
            <button onClick={() => setActiveTab('courses')} className={`flex flex-col items-center gap-1.5 w-16 ${activeTab === 'courses' ? (isDark ? 'text-white' : 'text-[#1e3264]') : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'courses' ? 'bg-yellow-400 text-[#1e3264]' : ''}`}>
                 <BookOpen size={20} className={activeTab === 'courses' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Courses</span>
            </button>
            <button onClick={() => setActiveTab('contact')} className={`flex flex-col items-center gap-1.5 w-16 ${activeTab === 'contact' ? (isDark ? 'text-white' : 'text-[#1e3264]') : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'contact' ? 'bg-yellow-400 text-[#1e3264]' : ''}`}>
                 <MapPin size={20} className={activeTab === 'contact' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Contact</span>
            </button>
            <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1.5 w-16 relative ${activeTab === 'profile' ? (isDark ? 'text-white' : 'text-[#1e3264]') : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'profile' ? 'bg-yellow-400 text-[#1e3264]' : ''}`}>
                 <User size={20} className={activeTab === 'profile' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Profile</span>
               {cart.length > 0 && <div className="absolute top-0 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />}
            </button>
         </div>
       )}
       {/* Exit Confirmation Dialog */}
       <AnimatePresence>
         {showExitConfirm && (
           <motion.div 
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             exit={{ opacity: 0 }}
             className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
           >
             <motion.div 
               initial={{ scale: 0.9, y: 20 }}
               animate={{ scale: 1, y: 0 }}
               exit={{ scale: 0.9, y: 20 }}
               className={`${isDark ? 'bg-slate-900' : 'bg-white'} w-full max-w-xs rounded-[2.5rem] p-8 text-center`}
             >
                <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-gray-50 text-[#1b3266]'}`}>
                   <Monitor size={32} />
                </div>
                <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Exit App?</h3>
                <p className="text-gray-500 text-xs mb-6 font-bold uppercase tracking-widest">Are you sure you want to go back?</p>
                <div className="flex gap-3">
                   <button 
                     onClick={() => setShowExitConfirm(false)}
                     className={`flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-gray-100 text-[#1b3266]'}`}
                   >
                     No
                   </button>
                   <button 
                     onClick={() => window.close()}
                     className="flex-1 py-4 rounded-2xl font-black text-xs uppercase tracking-widest bg-red-500 text-white active:scale-95 transition-all shadow-lg shadow-red-500/20"
                   >
                     Yes
                   </button>
                </div>
             </motion.div>
           </motion.div>
         )}
       </AnimatePresence>
    </div>
  )
}
