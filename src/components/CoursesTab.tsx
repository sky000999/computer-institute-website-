import React from 'react';
import { Course, COURSES } from '../constants';
import { Clock, ChevronRight, Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard } from 'lucide-react';

const IconMap: { [key: string]: any } = {
  Monitor, Code2, Database, Calculator, Briefcase, Award, FileSpreadsheet, FileText, BookOpen, Terminal, Presentation, Receipt, Code, Globe, Keyboard
};

export const CoursesTab = ({ onSelectCourse }: { onSelectCourse: (c: Course) => void }) => {
  const [search, setSearch] = React.useState('');
  const [filter, setFilter] = React.useState('All');
  
  const categories = ['All', 'Office', 'Accounting', 'Programming', 'Others'];

  const filtered = COURSES.filter(c => {
    const matchesSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = filter === 'All' || c.category === filter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="px-4 py-6 bg-[#fafafa] min-h-screen pb-32">
      <h2 className="text-3xl font-black text-[#1e3a8a] mb-2 tracking-tight">Courses</h2>
      <p className="text-gray-500 mb-6 text-sm">Pick a course to begin your journey.</p>

      <div className="bg-white rounded-xl border border-gray-200 flex items-center px-4 py-3 shadow-sm mb-4 focus-within:border-yellow-400 focus-within:ring-2 focus-within:ring-yellow-400/20 transition-all">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-400 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input 
          type="text" 
          placeholder="Search courses..." 
          className="bg-transparent border-none outline-none flex-1 text-sm text-[#1e3a8a] placeholder:text-gray-400"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-4 mb-4 scrollbar-hide -mx-4 px-4 px-2">
        {categories.map(c => (
          <button 
            key={c}
            onClick={() => setFilter(c)}
            className={`px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors ${filter === c ? 'bg-[#1e3a8a] text-white' : 'bg-white text-[#1e3a8a] border border-gray-200'}`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {filtered.map((course, idx) => {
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
        {filtered.length === 0 && (
          <div className="text-center py-10 text-gray-500 font-bold">No courses found.</div>
        )}
      </div>
    </div>
  );
};
