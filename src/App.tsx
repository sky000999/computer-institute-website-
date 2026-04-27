import React, { useState } from 'react';
import { Course, LOCATION } from './constants';
import { Phone, User, Monitor, Home, BookOpen, MapPin, Share2 } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

// Components
import { HomeTab } from './components/HomeTab';
import { CoursesTab } from './components/CoursesTab';
import { ContactTab } from './components/ContactTab';
import { ProfileTab } from './components/ProfileTab';
import { CourseDetailsTab } from './components/CourseDetailsTab';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [cart, setCart] = useState<string[]>([]);
  const [isAuth, setIsAuth] = useState(false);
  const [showCallMenu, setShowCallMenu] = useState(false);

  const addToCart = (courseId: string) => {
    if (!cart.includes(courseId)) {
      setCart([...cart, courseId]);
    }
  };

  const removeFromCart = (courseId: string) => {
    setCart(cart.filter(id => id !== courseId));
  };

  const TopBar = () => (
    <div className="bg-[#1e3a8a] sticky top-0 z-30 shadow-sm relative pt-safe-top">
      <div className="bg-yellow-400 py-1.5 text-center text-[10px] sm:text-xs font-black text-[#1e3a8a] uppercase tracking-widest">
        YOUR SKILLS · YOUR FUTURE · YOUR COMMITMENT
      </div>
      <div className="flex justify-between items-center px-4 py-3 bg-white">
        <a href="https://instagram.com/shriyamcomputerinstitute" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 sm:gap-3 shrink-0 group active:scale-95 transition-transform">
          <div className="bg-[#1e3a8a] p-2 sm:p-2.5 rounded-xl text-yellow-400 shrink-0 group-hover:bg-[#152e73] transition-colors">
            <Monitor size={24} className="stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-black text-[#1e3a8a] uppercase leading-none tracking-widest -mb-0.5">Shriyam</h1>
            <p className="text-[9px] sm:text-[10px] font-bold text-gray-500 uppercase tracking-widest leading-none">Computer Classes</p>
          </div>
        </a>
        <div className="flex items-center gap-2 sm:gap-3 shrink-0 relative">
          <div className="relative">
            <button 
              onClick={() => setShowCallMenu(!showCallMenu)}
              className="bg-yellow-400 text-[#1e3a8a] px-3 sm:px-4 py-2 flex items-center gap-2 rounded-full font-black text-[10px] tracking-wider uppercase active:scale-95 transition-transform shadow-sm shadow-yellow-400/20"
            >
              <Phone size={14} className="stroke-[2.5]" /> <span className="hidden sm:inline">Call us</span>
            </button>
            <AnimatePresence>
              {showCallMenu && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-12 right-0 bg-white border border-gray-100 shadow-xl rounded-2xl w-48 overflow-hidden z-50 flex flex-col"
                >
                  {LOCATION.phones.map((phone, idx) => (
                    <a 
                      key={phone} 
                      href={`tel:${phone}`}
                      onClick={() => setShowCallMenu(false)}
                      className={`px-4 py-3 text-sm font-bold text-[#1e3a8a] flex items-center justify-between hover:bg-gray-50 transition-colors ${idx !== 0 ? 'border-t border-gray-100' : ''}`}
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
              if (navigator.share) {
                navigator.share({ title: 'Shriyam Computer Classes', url: window.location.href }).catch((err) => {
                  if (err.name !== 'AbortError') console.error(err);
                });
              } else {
                prompt('Copy link:', window.location.href);
              }
            }}
            className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center bg-white active:scale-95 transition-transform shrink-0 outline-none hover:bg-gray-50 text-[#1e3a8a]"
          >
            <Share2 size={16} />
          </button>
          <button onClick={() => setActiveTab('profile')} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center relative bg-white active:scale-95 transition-transform shrink-0 outline-none">
            <User size={18} className="text-[#1e3a8a]" />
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

  return (
    <div className="bg-[#fafafa] min-h-screen font-sans text-slate-800 flex flex-col sm:max-w-md sm:mx-auto sm:border-x sm:border-gray-200 sm:shadow-2xl overflow-x-hidden relative">
       {/* Main App Container simulating mobile dimensions on desktop */}
       <TopBar />
       
       <main className="flex-1 overflow-x-hidden">
         {activeTab === 'home' && <HomeTab onSelectCourse={setSelectedCourse} onNavigate={setActiveTab} />}
         {activeTab === 'courses' && <CoursesTab onSelectCourse={setSelectedCourse} />}
         {activeTab === 'contact' && <ContactTab />}
         {activeTab === 'profile' && <ProfileTab isAuth={isAuth} setIsAuth={setIsAuth} cart={cart} removeFromCart={removeFromCart} />}
       </main>

       {/* Course Details Modal */}
       <AnimatePresence>
         {selectedCourse && (
           <CourseDetailsTab 
             course={selectedCourse} 
             onClose={() => setSelectedCourse(null)} 
             onAddToCart={() => addToCart(selectedCourse.id)}
             isInCart={cart.includes(selectedCourse.id)}
           />
         )}
       </AnimatePresence>

       {/* Bottom Navigation */}
       {!selectedCourse && (
         <div className="fixed sm:absolute bottom-0 w-full sm:w-[calc(100%-2px)] bg-white border-t border-gray-100 flex justify-around py-3 px-2 z-40 pb-[calc(1rem+env(safe-area-inset-bottom))] shadow-[0_-4px_10px_rgba(0,0,0,0.02)]">
            <button onClick={() => setActiveTab('home')} className={`flex flex-col items-center gap-1.5 w-16 ${activeTab === 'home' ? 'text-[#1e3a8a]' : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'home' ? 'bg-yellow-400 text-[#1e3a8a]' : ''}`}>
                 <Home size={20} className={activeTab === 'home' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Home</span>
            </button>
            <button onClick={() => setActiveTab('courses')} className={`flex flex-col items-center gap-1.5 w-16 ${activeTab === 'courses' ? 'text-[#1e3a8a]' : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'courses' ? 'bg-yellow-400 text-[#1e3a8a]' : ''}`}>
                 <BookOpen size={20} className={activeTab === 'courses' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Courses</span>
            </button>
            <button onClick={() => setActiveTab('contact')} className={`flex flex-col items-center gap-1.5 w-16 ${activeTab === 'contact' ? 'text-[#1e3a8a]' : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'contact' ? 'bg-yellow-400 text-[#1e3a8a]' : ''}`}>
                 <MapPin size={20} className={activeTab === 'contact' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Contact</span>
            </button>
            <button onClick={() => setActiveTab('profile')} className={`flex flex-col items-center gap-1.5 w-16 relative ${activeTab === 'profile' ? 'text-[#1e3a8a]' : 'text-gray-400 hover:text-gray-600'}`}>
               <div className={`p-1.5 rounded-full transition-colors ${activeTab === 'profile' ? 'bg-yellow-400 text-[#1e3a8a]' : ''}`}>
                 <User size={20} className={activeTab === 'profile' ? 'fill-transparent stroke-[2.5]' : ''} />
               </div>
               <span className="text-[10px] font-bold tracking-wide">Profile</span>
               {cart.length > 0 && <div className="absolute top-0 right-3 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white" />}
            </button>
         </div>
       )}
    </div>
  )
}
