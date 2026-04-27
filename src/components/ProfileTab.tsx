import React, { useState } from 'react';
import { Course, COURSES, LOCATION } from '../constants';
import { User, LogOut, Code2, Monitor, Database, Calculator, Briefcase, Award, Clock, ArrowLeft, Sun, Moon, Eye, Mail, Lock, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard } from 'lucide-react';

const IconMap: { [key: string]: any } = {
  Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard
};

export const ProfileTab = ({ 
  cart,
  removeFromCart,
  isAuth,
  setIsAuth
}: { 
  cart: string[],
  removeFromCart: (id: string) => void,
  isAuth: boolean,
  setIsAuth: (b: boolean) => void
}) => {
  const [view, setView] = useState<'welcome'|'signin'|'signup'>('welcome');
  const [theme, setTheme] = useState<'system'|'light'|'dark'>('light');
  
  if (isAuth) {
    // Logged In view showing Cart
    const cartCourses = COURSES.filter(c => cart.includes(c.id));
    
    return (
      <div className="bg-[#fafafa] min-h-screen pb-32">
         <div className="bg-[#1e3a8a] px-6 pt-12 pb-8 rounded-b-[3rem] relative shadow-lg text-center mb-8">
            <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center text-yellow-400 mx-auto mb-4 border-4 border-[#1e3a8a] shadow-xl">
               <User size={40} />
            </div>
            <h2 className="text-2xl font-black text-white">Student Dashboard</h2>
            <p className="text-white/70 text-sm">Welcome back!</p>
         </div>
         
         <div className="px-4">
            <div className="flex items-center justify-between mb-4">
               <h3 className="text-xl font-black text-[#1e3a8a] tracking-tight">Your Cart ({cart.length})</h3>
            </div>
            
            {cartCourses.length === 0 ? (
               <div className="bg-white rounded-3xl p-8 text-center border border-gray-100 shadow-sm">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center text-gray-400 mx-auto mb-4">
                     <Briefcase size={24} />
                  </div>
                  <h4 className="font-bold text-[#1e3a8a] mb-2">Cart is empty</h4>
                  <p className="text-sm text-gray-500">Explore our courses and add them to your cart to enroll.</p>
               </div>
            ) : (
               <div className="space-y-4">
                 {cartCourses.map(course => {
                   const Icon = IconMap[course.iconName] || Monitor;
                   return (
                     <div key={course.id} className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4">
                       <div className="w-16 h-16 rounded-2xl bg-[#1e3a8a] text-yellow-400 flex items-center justify-center shrink-0">
                         <Icon size={24} />
                       </div>
                       <div className="flex-1 min-w-0">
                         <h3 className="font-black text-[#1e3a8a] text-lg mb-1 truncate">{course.title}</h3>
                         <div className="flex items-center gap-2 mb-2">
                           <span className="flex items-center gap-1 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-[10px] font-bold">
                             <Clock size={10} /> {course.duration}
                           </span>
                         </div>
                       </div>
                       <button 
                         onClick={() => removeFromCart(course.id)}
                         className="w-10 h-10 rounded-full bg-red-50 text-red-500 flex items-center justify-center active:scale-95 transition-transform"
                       >
                         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 6h18"></path><path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6"></path><path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path></svg>
                       </button>
                     </div>
                   );
                 })}
                 
                 <a 
                   href={`tel:${LOCATION.phones[0]}`}
                   className="w-full bg-[#1e3a8a] text-yellow-400 py-4 rounded-xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-black/10 mt-6 block text-center active:scale-95 transition-transform"
                 >
                   Call to Finalize Enrollment
                 </a>
               </div>
            )}
            
            <button 
               onClick={() => setIsAuth(false)}
               className="mt-8 flex items-center justify-center gap-2 text-red-500 font-bold mx-auto px-4 py-2 hover:bg-red-50 rounded-lg transition-colors"
            >
               <LogOut size={16} /> Sign out
            </button>
         </div>
      </div>
    );
  }

  // Not Logged In
  if (view === 'signin' || view === 'signup') {
     return (
       <div className="bg-[#fafafa] min-h-screen">
          <div className="bg-[#1e3a8a] px-6 pt-12 pb-16 rounded-b-[2rem] text-white relative shadow-sm">
             <button onClick={() => setView('welcome')} className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white mb-6">
                <ArrowLeft size={20} />
             </button>
             <h2 className="text-3xl font-black leading-tight mb-2 tracking-tight">
               {view === 'signin' ? 'Welcome back.' : 'Create account.'}
             </h2>
             <p className="text-white/80 text-sm">
               {view === 'signin' ? 'Sign in to continue your learning journey.' : 'Join Shriyam Computer Classes today.'}
             </p>
          </div>
          
          <div className="px-4 -mt-8 relative z-10">
             <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
                {view === 'signup' && (
                  <div className="mb-4">
                    <label className="text-xs font-bold text-[#1e3a8a] mb-1 block">Full name</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <User size={18} />
                      </div>
                      <input type="text" placeholder="Your full name" className="w-full pl-11 pr-4 py-3 bg-[#fafafa] border border-gray-200 rounded-xl text-sm focus:border-[#1e3a8a] focus:ring-1 focus:ring-[#1e3a8a] outline-none transition-all" />
                    </div>
                  </div>
                )}
                
                <div className="mb-4">
                  <label className="text-xs font-bold text-[#1e3a8a] mb-1 block">Email</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Mail size={18} />
                    </div>
                    <input type="email" placeholder="you@example.com" className="w-full pl-11 pr-4 py-3 bg-[#fafafa] border border-gray-200 rounded-xl text-sm focus:border-[#1e3a8a] focus:ring-1 focus:ring-[#1e3a8a] outline-none transition-all" />
                  </div>
                </div>

                {view === 'signup' && (
                  <div className="mb-4">
                    <label className="text-xs font-bold text-[#1e3a8a] mb-1 block">Phone (optional)</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                        <span className="text-sm font-medium">+91</span>
                      </div>
                      <input type="tel" placeholder="10-digit mobile number" className="w-full pl-12 pr-4 py-3 bg-[#fafafa] border border-gray-200 rounded-xl text-sm focus:border-[#1e3a8a] focus:ring-1 focus:ring-[#1e3a8a] outline-none transition-all" />
                    </div>
                  </div>
                )}

                <div className="mb-6">
                  <label className="text-xs font-bold text-[#1e3a8a] mb-1 block">Password</label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-gray-400">
                      <Lock size={18} />
                    </div>
                    <input type="password" placeholder={view === 'signup' ? 'At least 6 characters' : 'Your password'} className="w-full pl-11 pr-11 py-3 bg-[#fafafa] border border-gray-200 rounded-xl text-sm focus:border-[#1e3a8a] focus:ring-1 focus:ring-[#1e3a8a] outline-none transition-all" />
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400">
                      <Eye size={18} />
                    </div>
                  </div>
                </div>

                <button 
                  onClick={() => setIsAuth(true)}
                  className="w-full bg-[#1e3a8a] text-white font-black text-sm uppercase tracking-widest py-4 rounded-xl mb-6 shadow-sm active:scale-95 transition-transform"
                >
                  {view === 'signin' ? 'Sign In' : 'Create Account'}
                </button>

                <p className="text-center text-xs text-gray-500">
                  {view === 'signin' ? "Don't have an account? " : "Already have an account? "}
                  <button onClick={() => setView(view === 'signin' ? 'signup' : 'signin')} className="font-bold text-[#1e3a8a]">
                    {view === 'signin' ? 'Create one' : 'Sign in'}
                  </button>
                </p>
             </div>
          </div>
       </div>
     )
  }

  return (
    <div className="bg-[#fafafa] min-h-screen py-16 px-4">
      <div className="text-center max-w-sm mx-auto">
         <div className="w-24 h-24 bg-[#1e3a8a] rounded-full mx-auto flex items-center justify-center text-yellow-400 mb-6 shadow-lg">
            <User size={40} />
         </div>
         <h2 className="text-3xl font-black text-[#1e3a8a] tracking-tight mb-2">Welcome to Shriyam</h2>
         <p className="text-gray-500 text-sm mb-10 leading-relaxed px-4">
           Sign in to track your enrollment, save courses and access your student profile.
         </p>
         
         <div className="space-y-3 mb-10">
           <button 
             onClick={() => setView('signin')}
             className="w-full bg-[#1e3a8a] text-white py-4 rounded-full font-black text-sm uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg shadow-[#1e3a8a]/20 active:scale-95 transition-transform"
           >
             <span className="text-lg leading-none">→</span> SIGN IN
           </button>
           <button 
             onClick={() => setView('signup')}
             className="w-full bg-white border border-[#1e3a8a] text-[#1e3a8a] py-4 rounded-full font-black text-sm uppercase tracking-widest active:scale-95 transition-transform"
           >
             CREATE ACCOUNT
           </button>
         </div>
         
         <div className="text-left mb-2 px-2">
            <span className="text-[10px] font-black text-gray-400 tracking-widest uppercase">Appearance</span>
         </div>
         <div className="bg-white border rounded-full p-1 border-gray-200 flex shadow-sm">
            <button 
               onClick={() => setTheme('system')}
               className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-bold transition-colors ${theme === 'system' ? 'bg-yellow-400 text-[#1e3a8a]' : 'text-gray-500 hover:text-[#1e3a8a]'}`}
            >
               <Monitor size={14} /> SYSTEM
            </button>
            <button 
               onClick={() => setTheme('light')}
               className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-bold transition-colors ${theme === 'light' ? 'bg-yellow-400 text-[#1e3a8a]' : 'text-gray-500 hover:text-[#1e3a8a]'}`}
            >
               <Sun size={14} /> LIGHT
            </button>
            <button 
               onClick={() => setTheme('dark')}
               className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-full text-xs font-bold transition-colors ${theme === 'dark' ? 'bg-[#1e3a8a] text-white' : 'text-gray-500 hover:text-[#1e3a8a]'}`}
            >
               <Moon size={14} /> DARK
            </button>
         </div>
      </div>
    </div>
  );
};
