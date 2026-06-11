import React from 'react';
import { Course, COURSES } from '../constants';
import { motion } from 'motion/react';
import { ChevronRight, Clock, Award, Briefcase, Zap, Monitor, Code2, Database, Calculator, Bell, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard, BarChart3, Table, Mail } from 'lucide-react';
import { EnrollSection } from './EnrollSection';

const IconMap: { [key: string]: any } = {
  Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard, BarChart3, Table, Mail
};

export const HomeTab = ({ onSelectCourse, onNavigate, isDark, cart = [] }: { onSelectCourse: (c: Course) => void, onNavigate: (tab: string) => void, isDark?: boolean, cart?: string[] }) => {
  const floatingIcons = [Monitor, Code2, Database, Globe, Keyboard, Terminal];
  
  return (
    <div className={`${isDark ? 'bg-slate-950 text-white' : 'bg-[#fafafa] text-slate-800'} min-h-screen pb-32 transition-colors duration-300 relative overflow-hidden`}>
      {/* Live Living Animation: Background Floating Elements */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-20 overflow-hidden mix-blend-overlay">
        {floatingIcons.map((Icon, idx) => (
          <motion.div
            key={idx}
            initial={{ y: "100vh", opacity: 0, scale: 0.5 }}
            animate={{ 
              y: "-20vh", 
              opacity: [0, 1, 1, 0],
              x: ["-5vw", "5vw", "-5vw"],
              rotate: [0, 180, 360]
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              delay: idx * 2.5,
              ease: "linear"
            }}
            className="absolute"
            style={{ left: `${15 + idx * 15}%` }}
          >
            <Icon size={32 + Math.random() * 40} className={isDark ? "text-yellow-400" : "text-[#1b3266]"} />
          </motion.div>
        ))}
      </div>

      <div className="px-4 py-4 relative z-10">
        
        {/* Hero Section */}
        <div className={`${isDark ? 'bg-slate-900 shadow-2xl' : 'bg-[#1b3266] shadow-sm'} rounded-3xl p-6 mb-4 relative overflow-hidden`}>
          <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-white text-[10px] font-bold tracking-widest uppercase mb-4">
            <Zap size={10} className="fill-white" />
            <span>Top Rated Tech Institute</span>
          </div>
          
          <a href="https://instagram.com/shriyamcomputerinstitute" target="_blank" rel="noopener noreferrer" className="block group mb-6">
            <h2 className="text-4xl font-black text-white leading-tight tracking-tighter uppercase group-active:scale-95 transition-transform">
              Shriyam
              <br />
              <span className="text-white">Computer Institute</span>
            </h2>
          </a>
          
          <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-[90%]">
            Transform your career with Vijayapur's most trusted computer education center. Expert guidance and practical sessions.
          </p>
          
          <button 
            onClick={() => onNavigate('courses')}
            className="w-full bg-yellow-400 text-[#1b3266] font-black uppercase text-sm py-4 rounded-full flex items-center justify-center gap-2 tracking-widest shadow-lg shadow-yellow-400/20 active:scale-95 transition-transform"
          >
            Start Learning <ChevronRight size={16} />
          </button>
        </div>

        {/* Grid Features */}
        <div className="grid grid-cols-2 gap-4 mb-4">
            <div className={`${isDark ? 'bg-slate-900' : 'bg-[#1b3266]'} rounded-2xl p-5 shadow-sm border border-black`}>
             <Clock size={20} className="text-yellow-400 mb-3" />
             <h4 className="text-white font-bold text-sm leading-tight">Daily Labs</h4>
             <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mt-1">Hands-on Practice</p>
           </div>
           
           <div className={`${isDark ? 'bg-slate-900 border-yellow-400/10 border' : 'bg-[#1b3266]'} rounded-2xl p-5 shadow-sm border border-black`}>
             <Award size={20} className="text-yellow-400 mb-3" />
             <h4 className="text-white font-bold text-sm leading-tight">Certified</h4>
             <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mt-1">Professional</p>
           </div>
        </div>

        {/* Why Choose Us */}
        <div className={`${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-black'} rounded-3xl p-6 border shadow-sm mb-8`}>
           <h3 className={`text-xl font-black tracking-tight mb-4 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Why learn with us?</h3>
           <div className="space-y-4">
              <div className="flex gap-4">
                 <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-blue-50 text-blue-600'}`}>
                    <Monitor size={18} />
                 </div>
                 <div>
                    <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Dedicated IT Lab</h4>
                    <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Practice daily on our high-performance systems with dedicated guidance.</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-blue-50 text-blue-600'}`}>
                    <Briefcase size={18} />
                 </div>
                 <div>
                    <h4 className={`font-bold text-sm ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Industry-Ready</h4>
                    <p className={`text-xs mt-1 leading-relaxed ${isDark ? 'text-slate-400' : 'text-gray-500'}`}>Syllabus designed based on current job market demands and software tools.</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Popular Courses */}
        <div className="flex items-center justify-between mb-4">
           <h3 className={`text-xl font-black tracking-tight ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Popular Courses</h3>
           <button 
             onClick={() => onNavigate('courses')}
             className="bg-yellow-400 text-[#1b3266] px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 active:scale-95 transition-transform"
           >
             See All <ChevronRight size={12} />
           </button>
        </div>

        <div className="space-y-4">
          {['master-combo', 'advance-excel', 'ms-word', 'tally-prime'].map((courseId) => {
            const course = COURSES.find(c => c.id === courseId);
            if (!course) return null;
            const Icon = IconMap[course.iconName] || Monitor;
            return (
              <div 
                key={course.id}
                onClick={() => onSelectCourse(course)}
                className={`${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100'} p-4 rounded-3xl border shadow-sm flex items-center gap-4 active:scale-95 transition-transform`}
              >
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-[#1b3266] text-yellow-400'}`}>
                  <Icon size={24} />
                </div>
                <div className="flex-1 min-w-0 pr-1">
                  <h3 className={`font-black text-sm sm:text-lg mb-0.5 truncate ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>{course.title}</h3>
                  <p className="text-gray-500 text-[9px] sm:text-xs line-clamp-1 leading-relaxed mb-2 font-medium">{course.description}</p>
                  <button className="bg-yellow-400 text-[#1b3266] px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm active:scale-95 transition-transform whitespace-nowrap">
                    Show Detail
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="pb-1">
          <EnrollSection isDark={isDark} cart={cart} />
        </div>
      </div>
    </div>
  );
};
