import React from 'react';
import { Course, COURSES } from '../constants';
import { Clock, ChevronRight, Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard, BarChart3, Table, Mail } from 'lucide-react';
import { EnrollSection } from './EnrollSection';

const IconMap: { [key: string]: any } = {
  Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard, BarChart3, Table, Mail
};

export const CoursesTab = ({ onSelectCourse, isDark, cart = [] }: { onSelectCourse: (c: Course) => void, isDark?: boolean, cart?: string[] }) => {
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('All');
  
  const categories = ['All', 'Office', 'Accounting', 'Programming', 'Others'];

  const filtered = COURSES.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const isOthers = !['Office', 'Accounting', 'Programming'].includes(c.category);
    const matchesCategory = filter === 'All' || (filter === 'Others' ? isOthers : c.category === filter);
    return matchesSearch && matchesCategory;
  });

  return (
    <div className={`px-4 py-6 min-h-screen pb-32 transition-colors duration-300 ${isDark ? 'bg-slate-950 text-white' : 'bg-[#fafafa] text-slate-800'}`}>
      <h2 className={`text-3xl font-black mb-2 tracking-tight ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Courses</h2>
      <p className="text-gray-500 mb-6 text-sm">Pick a course to begin your journey.</p>

      <div className={`${isDark ? 'bg-slate-900 border-slate-800 focus-within:border-yellow-400' : 'bg-white border-gray-200 focus-within:border-yellow-400'} rounded-xl border flex items-center px-4 py-3 shadow-sm mb-4 focus-within:ring-2 focus-within:ring-yellow-400/20 transition-all`}>
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          type="text" 
          placeholder="Search courses..." 
          className={`bg-transparent border-none outline-none flex-1 text-sm ${isDark ? 'text-white' : 'text-[#1b3266]'} placeholder:text-gray-400`}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide -mx-4 px-4">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === c 
              ? (isDark ? 'bg-yellow-400 text-slate-900' : 'bg-[#1b3266] text-white shadow-lg shadow-[#1b3266]/20') 
              : (isDark ? 'bg-slate-900 text-slate-400 border border-slate-800' : 'bg-white text-[#1b3266] border border-gray-200')}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((course) => {
          const Icon = IconMap[course.iconName] || Monitor;
          return (
            <div 
              key={course.id}
              onClick={() => onSelectCourse(course)}
              className={`${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-black'} p-4 rounded-3xl border shadow-sm flex items-center gap-4 active:scale-95 transition-transform`}
            >
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-[#1b3266] text-yellow-400'}`}>
                <Icon size={24} />
              </div>
              <div className="flex-1 min-w-0 pr-1">
                <h3 className={`font-black text-sm sm:text-lg mb-0.5 truncate ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>{course.title}</h3>
                <p className="text-gray-500 text-[9px] sm:text-xs line-clamp-1 leading-relaxed mb-3 font-medium">{course.description}</p>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex gap-2">
                    <span className="bg-yellow-400/10 text-yellow-600 px-2 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider">
                      {course.level}
                    </span>
                  </div>
                  <button className="bg-yellow-400 text-[#1b3266] px-3 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest shadow-sm active:scale-95 transition-transform flex-shrink-0 whitespace-nowrap">
                    Show Detail
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-10 text-gray-500 font-bold">No courses found.</div>
        )}
      </div>
      <div className="pb-1">
        <EnrollSection isDark={isDark} cart={cart} />
      </div>
    </div>
  );
};
