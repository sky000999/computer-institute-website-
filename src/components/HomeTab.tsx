import React from 'react';
import { Course, COURSES } from '../constants';
import { motion } from 'motion/react';
import { ChevronRight, Clock, Award, Briefcase, Zap, Monitor, Code2, Database, Calculator, Bell, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard } from 'lucide-react';

const IconMap: { [key: string]: any } = {
  Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard
};

export const HomeTab = ({ onSelectCourse, onNavigate }: { onSelectCourse: (c: Course) => void, onNavigate: (tab: string) => void }) => {
  return (
    <div className="bg-[#fafafa] min-h-screen pb-32">
      <div className="px-4 py-4">
        
        {/* Hero Section */}
        <div className="bg-[#1e3a8a] rounded-3xl p-6 mb-4 relative overflow-hidden shadow-sm">
          <div className="inline-flex items-center gap-1 bg-white/10 px-3 py-1 rounded-full text-yellow-400 text-[10px] font-bold tracking-widest uppercase mb-4">
            <Zap size={10} className="fill-yellow-400" />
            <span>Professional Computer Training</span>
          </div>
          
          <h2 className="text-4xl font-black text-white leading-none tracking-tight mb-4">
            Master your
            <br />
            <span className="text-yellow-400">digital future.</span>
          </h2>
          
          <p className="text-gray-300 text-sm leading-relaxed mb-6 max-w-[90%]">
            Step into Vijayapur's premier tech institute. Comprehensive programs and daily lab sessions to accelerate your career.
          </p>
          
          <button 
            onClick={() => onNavigate('courses')}
            className="w-full bg-yellow-400 text-black font-black uppercase text-sm py-4 rounded-full flex items-center justify-center gap-2 tracking-widest shadow-lg shadow-yellow-400/20 active:scale-95 transition-transform"
          >
            Start Learning <ChevronRight size={16} />
          </button>
        </div>

        {/* Announcement Banner */}
        <div className="bg-yellow-400 rounded-3xl p-4 flex items-start gap-4 mb-4 shadow-sm">
           <div className="bg-[#1e3a8a] rounded-2xl p-2 md:p-3 text-yellow-400 shrink-0">
             <Bell size={20} />
           </div>
           <div>
             <h4 className="font-black text-[#1e3a8a] text-sm mb-1 leading-tight">New batches starting soon!</h4>
             <p className="text-[#1e3a8a]/80 text-xs font-medium leading-relaxed">
               Walk in to enroll for the next batches of Tally Prime, Advanced Excel and C Programming.
             </p>
           </div>
        </div>

        {/* Grid Features */}
        <div className="grid grid-cols-2 gap-4 mb-8">
           <div className="bg-[#1e3a8a] rounded-2xl p-5 shadow-sm">
             <Clock size={20} className="text-yellow-400 mb-3" />
             <h4 className="text-white font-bold text-sm leading-tight">Daily Labs</h4>
             <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mt-1">Hands-on Practice</p>
           </div>
           
           <div className="bg-[#1e3a8a] rounded-2xl p-5 shadow-sm">
             <Award size={20} className="text-yellow-400 mb-3" />
             <h4 className="text-white font-bold text-sm leading-tight">Certified</h4>
             <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mt-1">Professional</p>
           </div>
           
           <div className="bg-[#1e3a8a] rounded-2xl p-5 shadow-sm">
             <div className="w-5 h-5 rounded border border-yellow-400 flex items-center justify-center mb-3 text-yellow-400">
                <div className="w-2 h-2 rounded bg-yellow-400" />
             </div>
             <h4 className="text-white font-bold text-sm leading-tight">100%</h4>
             <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mt-1">Practical Learning</p>
           </div>
           
           <div className="bg-[#1e3a8a] rounded-2xl p-5 shadow-sm">
             <Briefcase size={20} className="text-yellow-400 mb-3" />
             <h4 className="text-white font-bold text-sm leading-tight">Job Ready</h4>
             <p className="text-yellow-400 text-[10px] font-bold uppercase tracking-widest mt-1">Skills & Tools</p>
           </div>
        </div>

        {/* Why Choose Us */}
        <div className="bg-white rounded-3xl p-6 border border-gray-100 shadow-sm mb-8">
           <h3 className="text-xl font-black text-[#1e3a8a] tracking-tight mb-4">Why learn with us?</h3>
           <div className="space-y-4">
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Monitor size={18} />
                 </div>
                 <div>
                    <h4 className="font-bold text-[#1e3a8a] text-sm">Dedicated Computer Lab</h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Practice your learnings daily on our dedicated systems with individual attention.</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Award size={18} />
                 </div>
                 <div>
                    <h4 className="font-bold text-[#1e3a8a] text-sm">Valuable Certification</h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Boost your resume with our recognized certificates upon course completion.</p>
                 </div>
              </div>
              <div className="flex gap-4">
                 <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Briefcase size={18} />
                 </div>
                 <div>
                    <h4 className="font-bold text-[#1e3a8a] text-sm">Industry-Aligned Syllabus</h4>
                    <p className="text-xs text-gray-500 mt-1 leading-relaxed">Learn Tally Prime with GST, Advanced Excel, and C/C++ programming tailored for jobs.</p>
                 </div>
              </div>
           </div>
        </div>

        {/* Popular Courses */}
        <div className="flex items-center justify-between mb-4">
           <h3 className="text-xl font-black text-[#1e3a8a] tracking-tight">Popular Courses</h3>
           <button 
             onClick={() => onNavigate('courses')}
             className="bg-yellow-400 text-black px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 active:scale-95 transition-transform"
           >
             See All <ChevronRight size={12} />
           </button>
        </div>

        <div className="space-y-4">
          {COURSES.slice(0, 4).map((course) => {
            const Icon = IconMap[course.iconName] || Monitor;
            return (
              <div 
                key={course.id}
                onClick={() => onSelectCourse(course)}
                className="bg-white p-4 rounded-3xl border border-gray-100 shadow-sm flex items-center gap-4 active:scale-95 transition-transform"
              >
                <div className="w-16 h-16 rounded-2xl bg-[#1e3a8a] text-yellow-400 flex items-center justify-center shrink-0">
                  <Icon size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-black text-[#1e3a8a] text-lg mb-1 truncate">{course.title}</h3>
                  <p className="text-gray-500 text-xs line-clamp-2 leading-relaxed mb-3">{course.description}</p>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-[10px] font-bold">
                      <Clock size={10} /> {course.duration}
                    </span>
                    <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                      {course.level}
                    </span>
                  </div>
                </div>
                <ChevronRight size={20} className="text-gray-400 shrink-0" />
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
};
