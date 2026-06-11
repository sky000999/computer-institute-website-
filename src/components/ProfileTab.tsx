import React, { useState } from 'react';
import { Course, COURSES, LOCATION } from '../constants';
import { User, LogOut, Code2, Monitor, Database, Calculator, Briefcase, Award, Clock, ArrowLeft, Sun, Moon, Eye, Mail, Lock, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard, BarChart3, Table } from 'lucide-react';
import { EnrollSection } from './EnrollSection';

const IconMap: { [key: string]: any } = {
  Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard, BarChart3, Table, Mail
};

export const ProfileTab = ({ 
  cart,
  removeFromCart,
  isAuth,
  setIsAuth,
  user,
  setUser,
  theme,
  setTheme,
  isDark,
  onNavigate
}: { 
  cart: string[],
  removeFromCart: (id: string) => void,
  isAuth: boolean,
  setIsAuth: (b: boolean) => void,
  user: {name: string, email: string, referralCode: string} | null,
  setUser: (u: {name: string, email: string, referralCode: string} | null) => void,
  theme: 'light' | 'dark' | 'system',
  setTheme: (t: 'light' | 'dark' | 'system') => void,
  isDark: boolean;
  onNavigate?: (tab: string) => void;
}) => {
  const [view, setView] = useState<'welcome'|'signin'|'signup'>('welcome');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [showResetDialog, setShowResetDialog] = useState(false);
  
  const handleAuth = () => {
    if (view === 'signup') {
      const referralCode = `SHRIYAM-${Math.random().toString(36).substring(2, 8).toUpperCase()}`;
      setUser({ name: formData.name || 'Student', email: formData.email, referralCode });
    } else {
      setUser({ name: user?.name || 'Student', email: formData.email, referralCode: user?.referralCode || 'SHRIYAM-NEW' });
    }
    setIsAuth(true);
  };
  
  if (isAuth) {
    // Logged In view showing Cart
    const cartCourses = COURSES.filter(c => cart.includes(c.id));
    
    return (
      <div className={`min-h-screen pb-32 transition-colors duration-300 ${isDark ? 'bg-slate-950' : 'bg-[#fafafa]'}`}>
         <div className={`${isDark ? 'bg-slate-900 shadow-2xl' : 'bg-[#1b3266] shadow-lg'} px-6 pt-12 pb-8 rounded-b-[3rem] relative text-center mb-8`}>
            <div className={`w-24 h-24 rounded-full flex items-center justify-center text-yellow-400 mx-auto mb-4 border-4 shadow-xl ${isDark ? 'bg-slate-800 border-slate-950' : 'bg-white/10 border-[#1b3266]'}`}>
               <User size={40} />
            </div>
            <h2 className="text-2xl font-black text-white">{user?.name || 'Student Dashboard'}</h2>
            <p className="text-white/70 text-sm">{user?.email || 'Welcome back!'}</p>
         </div>

         {/* Theme Selector */}
         <div className="px-4 mb-8">
            <h3 className={`text-[10px] font-black uppercase tracking-widest mb-3 px-2 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>Appearance</h3>
            <div className={`p-1 rounded-2xl border flex gap-1 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
               <button 
                 onClick={() => setTheme('system')}
                 className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${theme === 'system' ? 'bg-yellow-400 text-[#1b3266]' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <Monitor size={14} /> System
               </button>
               <button 
                 onClick={() => setTheme('light')}
                 className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${theme === 'light' ? 'bg-yellow-400 text-[#1b3266]' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <Sun size={14} /> Light
               </button>
               <button 
                 onClick={() => setTheme('dark')}
                 className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${theme === 'dark' ? (isDark ? 'bg-slate-700 text-white' : 'bg-[#1b3266] text-white') : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <Moon size={14} /> Dark
               </button>
            </div>
         </div>
         
         <div className="px-4">
            <div className="flex items-center justify-between mb-4">
               <h3 className={`text-xl font-black tracking-tight ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Your Cart ({cart.length})</h3>
            </div>
            
            {cartCourses.length === 0 ? (
               <div className={`rounded-[2.5rem] p-8 text-center border shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
                  <div className={`w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 ${isDark ? 'bg-slate-800 text-slate-600' : 'bg-gray-50 text-gray-300'}`}>
                     <BookOpen size={32} />
                  </div>
                  <h4 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>No Courses Enrolled</h4>
                  <p className="text-sm text-gray-500 mb-8 max-w-[220px] mx-auto">Your cart is empty. Pick your favorite course to begin your career.</p>
                  
                  <button 
                    onClick={() => onNavigate?.('courses')}
                    className="bg-yellow-400 text-[#1b3266] px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-yellow-400/20 active:scale-95 transition-all"
                  >
                    Add a Course
                  </button>
               </div>
            ) : (
               <div className="space-y-4">
                 {cartCourses.map(course => {
                   const Icon = IconMap[course.iconName] || Monitor;
                   return (
                     <div key={course.id} className={`p-4 rounded-3xl border shadow-sm flex items-center gap-4 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'}`}>
                       <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-[#1b3266] text-yellow-400'}`}>
                         <Icon size={24} />
                       </div>
                       <div className="flex-1 min-w-0">
                         <h3 className={`font-black text-lg mb-1 truncate ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>{course.title}</h3>
                         <div className="flex items-center gap-2 mb-2">
                           <span className={`px-2 py-1 rounded-full text-[10px] font-bold ${isDark ? 'bg-slate-800 text-slate-400' : 'bg-gray-100 text-gray-600'}`}>
                             {course.category}
                           </span>
                         </div>
                       </div>
                       <button 
                         onClick={() => removeFromCart(course.id)}
                         className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center active:scale-95 transition-transform"
                       >
                         <LogOut size={16} className="rotate-90" />
                       </button>
                     </div>
                   );
                 })}
                 
                 <a 
                   href={`tel:${LOCATION.phones[0]}`}
                   className={`w-full py-4 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl mt-6 block text-center active:scale-95 transition-transform ${isDark ? 'bg-yellow-400 text-slate-900 shadow-yellow-400/20' : 'bg-[#1b3266] text-yellow-400 shadow-black/10'}`}
                 >
                   Enroll Now
                 </a>
               </div>
            )}
            
            <div className="pb-1 mt-6">
              <EnrollSection isDark={isDark} cart={cart} customText="Soon, you will be at the top!" />
            </div>

            <button 
               onClick={() => {
                 setIsAuth(false);
                 setUser(null);
               }}
               className={`mt-8 flex items-center justify-center gap-2 font-bold mx-auto px-4 py-2 rounded-lg transition-colors ${isDark ? 'text-red-400 hover:bg-red-500/10' : 'text-red-500 hover:bg-red-50'}`}
            >
               <LogOut size={16} /> Sign out
            </button>
         </div>
         {showResetDialog && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
             <div className={`${isDark ? 'bg-slate-900' : 'bg-white'} w-full max-w-xs rounded-[2.5rem] p-8 text-center`}>
                <div className={`w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-gray-50 text-[#1b3266]'}`}>
                   <Lock size={32} />
                </div>
                <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Reset Password</h3>
                <p className="text-gray-500 text-xs mb-6 font-medium leading-relaxed">Please contact us via phone or visit the institute to verify your identity and reset your account password.</p>
                <div className="flex flex-col gap-3">
                   <a 
                     href={`tel:${LOCATION.phones[0]}`}
                     className="w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest bg-yellow-400 text-[#1b3266] active:scale-95 transition-all shadow-lg"
                   >
                     Call Institute
                   </a>
                   <button 
                     onClick={() => setShowResetDialog(false)}
                     className={`w-full py-4 rounded-2xl font-black text-xs uppercase tracking-widest active:scale-95 transition-all ${isDark ? 'bg-slate-800 text-white' : 'bg-gray-100 text-[#1b3266]'}`}
                   >
                     Maybe Later
                   </button>
                </div>
             </div>
           </div>
         )}
      </div>
    );
  }

  // Not Logged In
  if (view === 'signin' || view === 'signup') {
     return (
       <div className={`min-h-screen transition-colors duration-300 ${isDark ? 'bg-slate-950 text-white' : 'bg-[#fafafa]'}`}>
          <div className={`${isDark ? 'bg-slate-900 shadow-lg' : 'bg-[#1b3266] shadow-sm'} px-6 pt-12 pb-16 rounded-b-[2rem] text-white relative`}>
             <button onClick={() => setView('welcome')} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white mb-6">
                <ArrowLeft size={20} />
             </button>
             <h2 className="text-3xl font-black leading-tight mb-2 tracking-tight lowercase">
               {view === 'signin' ? 'Welcome back.' : 'Create account.'}
             </h2>
             <p className="text-white/80 text-sm">
               {view === 'signin' ? 'Sign in to continue your learning journey.' : 'Join Shriyam Computer Institute today.'}
             </p>
          </div>
          
          <div className="px-4 -mt-8 relative z-10">
              <div className={`rounded-3xl p-6 shadow-sm border ${isDark ? 'bg-slate-900 border-slate-800 shadow-2xl' : 'bg-white border-gray-100'}`}>
                {view === 'signup' && (
                  <div className="mb-4">
                    <label className={`text-[10px] font-black uppercase tracking-widest mb-1 shadow-sm block ${isDark ? 'text-slate-400' : 'text-[#1b3266]'}`}>Full name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <User size={18} />
                      </div>
                      <input 
                        type="text" 
                        placeholder="Your full name" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className={`w-full pl-11 pr-4 py-3 border rounded-xl text-sm outline-none transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-yellow-400' : 'bg-[#fafafa] border-gray-200 focus:border-[#1b3266] focus:ring-1 focus:ring-[#1b3266]'}`} 
                      />
                    </div>
                  </div>
                )}
                
                <div className="mb-4">
                  <label className={`text-[10px] font-black uppercase tracking-widest mb-1 shadow-sm block ${isDark ? 'text-slate-400' : 'text-[#1b3266]'}`}>Email address</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Mail size={18} />
                    </div>
                    <input 
                      type="email" 
                      placeholder="you@example.com" 
                      value={formData.email}
                      onChange={(e) => setFormData({...formData, email: e.target.value})}
                      className={`w-full pl-11 pr-4 py-3 border rounded-xl text-sm outline-none transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-yellow-400' : 'bg-[#fafafa] border-gray-200 focus:border-[#1b3266] focus:ring-1 focus:ring-[#1b3266]'}`} 
                    />
                  </div>
                </div>

                <div className="mb-6">
                  <label className={`text-[10px] font-black uppercase tracking-widest mb-1 shadow-sm block ${isDark ? 'text-slate-400' : 'text-[#1b3266]'}`}>Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Lock size={18} />
                    </div>
                    <input 
                      type={showPassword ? "text" : "password"} 
                      placeholder={view === 'signup' ? 'At least 6 characters' : 'Your password'} 
                      value={formData.password}
                      onChange={(e) => setFormData({...formData, password: e.target.value})}
                      className={`w-full pl-11 pr-11 py-3 border rounded-xl text-sm outline-none transition-all ${isDark ? 'bg-slate-800 border-slate-700 text-white focus:border-yellow-400' : 'bg-[#fafafa] border-gray-200 focus:border-[#1b3266] focus:ring-1 focus:ring-[#1b3266]'}`} 
                    />
                    <button 
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 focus:outline-none"
                    >
                      <Eye size={18} className={showPassword ? 'text-yellow-400' : ''} />
                    </button>
                  </div>
                </div>

                {view === 'signin' && (
                  <div className="flex justify-end mb-4">
                    <button 
                      onClick={() => setShowResetDialog(true)}
                      className={`text-[10px] font-black uppercase tracking-widest ${isDark ? 'text-yellow-400' : 'text-[#1b3266]'}`}
                    >
                      Forgot Password?
                    </button>
                  </div>
                )}

                <button 
                  onClick={handleAuth}
                  className={`w-full font-black text-xs uppercase tracking-widest py-4 rounded-xl mb-6 shadow-sm active:scale-95 transition-transform ${isDark ? 'bg-yellow-400 text-slate-900' : 'bg-[#1b3266] text-white shadow-[#1b3266]/20'}`}
                >
                  {view === 'signin' ? 'Sign In' : 'Create Account'}
                </button>

                <p className="text-center text-xs text-gray-400 font-bold uppercase tracking-widest">
                  {view === 'signin' ? "No account? " : "Joined? "}
                  <button onClick={() => setView(view === 'signin' ? 'signup' : 'signin')} className={`font-black ml-1 ${isDark ? 'text-yellow-400' : 'text-[#1b3266]'}`}>
                    {view === 'signin' ? 'Create' : 'Sign in'}
                  </button>
                </p>
             </div>
          </div>
       </div>
     )
  }

  return (
    <div className={`min-h-screen py-16 px-4 transition-colors duration-300 ${isDark ? 'bg-slate-950' : 'bg-[#fafafa]'}`}>
      <div className="text-center max-w-sm mx-auto">
         <div className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center text-yellow-400 mb-6 shadow-2xl ${isDark ? 'bg-slate-900' : 'bg-[#1b3266]'}`}>
            <User size={40} />
         </div>
         <h2 className={`text-3xl font-black tracking-tight mb-2 lowercase ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Welcome to Shriyam.</h2>
         <p className="text-gray-500 text-sm mb-10 leading-relaxed px-4">
           Sign in to track your enrollment, save courses and access your student profile.
         </p>
         
         <div className="space-y-4 mb-10">
           <button 
             onClick={() => setView('signin')}
             className={`w-full py-4 rounded-full font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg active:scale-95 transition-transform ${isDark ? 'bg-yellow-400 text-slate-900 shadow-yellow-400/20' : 'bg-[#1b3266] text-white shadow-[#1b3266]/20'}`}
           >
             SIGN IN
           </button>
           <button 
             onClick={() => setView('signup')}
             className={`w-full py-4 rounded-full font-black text-xs uppercase tracking-widest active:scale-95 transition-transform border ${isDark ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-[#1b3266] text-[#1b3266]'}`}
           >
             CREATE ACCOUNT
           </button>
         </div>
         
         <div className="mt-16 pt-8 border-t border-gray-100 max-w-[240px] mx-auto">
            <p className="text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase mb-4">Appearance Mode</p>
            <div className={`border rounded-full p-1 flex shadow-sm ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-200'}`}>
               <button 
                 onClick={() => setTheme('system')}
                 className={`flex-1 flex items-center justify-center py-2.5 rounded-full transition-all ${theme === 'system' ? 'bg-yellow-400 text-[#1b3266]' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <Monitor size={16} />
               </button>
               <button 
                 onClick={() => setTheme('light')}
                 className={`flex-1 flex items-center justify-center py-2.5 rounded-full transition-all ${theme === 'light' ? 'bg-yellow-400 text-[#1b3266]' : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <Sun size={16} />
               </button>
               <button 
                 onClick={() => setTheme('dark')}
                 className={`flex-1 flex items-center justify-center py-2.5 rounded-full transition-all ${theme === 'dark' ? (isDark ? 'bg-slate-700 text-white' : 'bg-[#1b3266] text-white') : 'text-gray-400 hover:text-gray-600'}`}
               >
                 <Moon size={16} />
               </button>
            </div>
         </div>
         
         <div className="mt-8 pb-1">
            <EnrollSection isDark={isDark} cart={cart} customText="Soon, you will be at the top!" />
         </div>
      </div>
    </div>
  );
};
