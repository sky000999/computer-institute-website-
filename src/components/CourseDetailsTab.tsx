import React from 'react';
import { Course, LOCATION } from '../constants';
import { motion } from 'motion/react';
import { ArrowLeft, User, List, Target, CheckCircle2, PhoneCall, Check } from 'lucide-react';

export const CourseDetailsTab = ({ 
  course, 
  onClose,
  onAddToCart,
  isInCart,
  isDark
}: { 
  course: Course, 
  onClose: () => void,
  onAddToCart: () => void,
  isInCart: boolean,
  isDark?: boolean
}) => {
  return (
    <motion.div 
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className={`fixed inset-0 z-50 flex flex-col pt-safe-top overflow-hidden ${isDark ? 'bg-slate-950' : 'bg-[#fafafa]'}`}
    >
      {/* Header */}
      <div className={`${isDark ? 'bg-[#0f172a]' : 'bg-[#1e3264]'} text-white px-4 py-8 rounded-b-[2.5rem] relative shadow-lg shrink-0`}>
         <button 
           onClick={onClose}
           className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center text-white mb-6 hover:bg-white/20 transition-colors"
         >
           <ArrowLeft size={20} />
         </button>
         
         <div className="flex items-center gap-2 mb-4">
            <span className="bg-yellow-400 text-black px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest leading-none">
              {course.level}
            </span>
         </div>
         
         <h1 className="text-3xl font-black leading-tight mb-4 tracking-tight">{course.title}</h1>
         <p className="text-white/80 text-sm leading-relaxed font-medium">
            {course.description}
         </p>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-6 pb-32 space-y-8">
        
        {/* Detailed syllabus */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className={`${isDark ? 'bg-slate-800' : 'bg-[#1e3264]'} p-1.5 rounded-lg text-yellow-400`}>
              <List size={16} />
            </div>
            <h3 className={`font-black text-lg ${isDark ? 'text-white' : 'text-[#1e3264]'}`}>Detailed syllabus</h3>
          </div>
          
          <div className="space-y-4">
            {course.modules.map((mod, idx) => (
              <div key={idx} className={`${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'} p-5 rounded-3xl border shadow-sm`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-[10px] font-black shrink-0 ${isDark ? 'bg-slate-800 text-white' : 'bg-[#1e3264] text-white'}`}>
                    M{idx + 1}
                  </div>
                  <h4 className={`font-black ${isDark ? 'text-white' : 'text-[#1e3264]'}`}>{mod.title}</h4>
                </div>
                
                <ul className="space-y-3 pl-3">
                  {mod.items.map((item, i) => (
                    <li key={i} className={`flex items-start gap-3 text-sm font-medium ${isDark ? 'text-slate-400' : 'text-[#1e3264]/80'}`}>
                      <div className="w-1.5 h-1.5 rounded-full bg-yellow-400 mt-2 shrink-0" />
                      <span className="leading-tight">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* What you'll achieve */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className={`${isDark ? 'bg-slate-800' : 'bg-[#1e3264]'} p-1.5 rounded-lg text-yellow-400`}>
              <Target size={16} />
            </div>
            <h3 className={`font-black text-lg ${isDark ? 'text-white' : 'text-[#1e3264]'}`}>What you'll achieve</h3>
          </div>
          <div className="space-y-2">
            {course.outcomes.map((item, idx) => (
              <div key={idx} className={`${isDark ? 'bg-slate-900 border-slate-800 shadow-sm' : 'bg-white border-gray-100 shadow-sm'} p-4 rounded-xl border flex items-center gap-3`}>
                 <div className={`w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0 ${isDark ? 'text-slate-900' : 'text-[#1e3264]'}`}>
                   <Check size={12} strokeWidth={3} />
                 </div>
                 <span className={`text-sm font-medium leading-tight ${isDark ? 'text-slate-300' : 'text-[#1e3264]'}`}>{item}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Who is this for */}
        <section>
          <div className="flex items-center gap-2 mb-4">
            <div className={`${isDark ? 'bg-slate-800' : 'bg-[#1e3264]'} p-1.5 rounded-lg text-yellow-400`}>
              <User size={16} />
            </div>
            <h3 className={`font-black text-lg ${isDark ? 'text-white' : 'text-[#1e3264]'}`}>Who is this for</h3>
          </div>
          <div className="space-y-2">
            {(course.whoIsThisFor || [
              "Office staff and accountants",
              "Data analysts and MIS executives",
              "Business owners managing reports",
              "Students preparing for jobs"
            ]).map((item, idx) => (
              <div key={idx} className={`${isDark ? 'bg-slate-900 border-slate-800 shadow-sm' : 'bg-white border-gray-100 shadow-sm'} p-4 rounded-xl border flex items-center gap-3`}>
                 <div className={`w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center shrink-0 ${isDark ? 'text-slate-900' : 'text-[#1e3264]'}`}>
                   <User size={12} />
                 </div>
                 <span className={`text-sm font-medium ${isDark ? 'text-slate-300' : 'text-[#1e3264]'}`}>{item}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Float Action Bar */}
      <div className="absolute bottom-4 left-4 right-4 flex gap-2 z-20">
         <button 
           onClick={onAddToCart}
           className={`flex-1 ${isInCart ? 'bg-green-500 text-white shadow-green-500/20' : 'bg-yellow-400 text-[#1e3264] shadow-yellow-400/20'} py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl active:scale-95 transition-all`}
         >
           {isInCart ? <><CheckCircle2 size={16} /> IN CART</> : '+ ADD TO CART'}
         </button>
         
         <a 
           href={`tel:${LOCATION.phones[0]}`}
           className="w-14 shrink-0 bg-yellow-400 text-[#1e3264] py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center shadow-xl shadow-yellow-400/20 active:scale-95 transition-all"
         >
           <PhoneCall size={20} />
         </a>
      </div>
    </motion.div>
  );
};
