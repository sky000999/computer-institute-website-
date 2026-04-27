import React, { useState, useEffect } from 'react';
import { Sparkles, Monitor, GraduationCap, Award, MapPin, Mail, Phone, Clock, ArrowRight, Instagram, Facebook, X, CheckCircle2, ChevronRight, Menu, User, Share2, ArrowUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COURSES, LOCATION, Course } from './constants';
import WhatsAppIcon from './components/WhatsAppIcon';
import AuthModal from './components/AuthModal';

const IconMap: Record<string, any> = {
  Monitor,
  GraduationCap,
  Award,
  Clock,
  Sparkles
};

const Navbar = ({ onOpenAuth }: { onOpenAuth: () => void }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={\`fixed w-full z-50 transition-all duration-300 \${scrolled ? 'bg-blue-950/95 backdrop-blur-md py-4 shadow-xl' : 'bg-blue-950 py-6 border-b border-white/10'}\`}>
      <div className="max-w-7xl mx-auto px-4 md:px-10">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <Monitor size={32} className="text-white" />
            <div>
              <h1 className="text-xl md:text-2xl font-black text-white tracking-tighter uppercase leading-none">Shriyam</h1>
              <p className="text-[10px] font-bold text-white uppercase tracking-[0.3em] opacity-80">Computer Classes</p>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-sm font-bold text-white uppercase tracking-widest hover:text-white transition-colors opacity-80 hover:opacity-100">Home</a>
            <a href="#courses" className="text-sm font-bold text-white uppercase tracking-widest hover:text-white transition-colors opacity-80 hover:opacity-100">Courses</a>
            <a href="#about" className="text-sm font-bold text-white uppercase tracking-widest hover:text-white transition-colors opacity-80 hover:opacity-100">About</a>
            <a href="#contact" className="text-sm font-bold text-white uppercase tracking-widest hover:text-white transition-colors opacity-80 hover:opacity-100">Contact</a>
          </div>

          <div className="flex items-center gap-6">
            <button onClick={onOpenAuth} className="text-yellow-400 hover:text-white transition-colors hidden sm:block">
              <User size={24} />
            </button>
            <a href="#contact" className="hidden sm:flex items-center gap-2 text-yellow-400 font-bold text-sm hover:text-white transition-colors uppercase tracking-widest">
              <Phone size={24} className="group-hover:rotate-12 transition-transform" />
            </a>
            
            <button className="md:hidden text-yellow-400" onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isOpen && (
             <motion.div 
               initial={{ opacity: 0, y: -20 }}
               animate={{ opacity: 1, y: 0 }}
               exit={{ opacity: 0, y: -20 }}
               className="md:hidden bg-black border-b border-white px-4 pt-2 pb-6 space-y-2 shadow-lg mt-4"
             >
               <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-lg font-bold text-white uppercase tracking-tight">Home</a>
               <a href="#courses" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-lg font-bold text-white uppercase tracking-tight opacity-70">Courses</a>
               <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-lg font-bold text-white uppercase tracking-tight opacity-70">About</a>
               <a href="#contact" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-lg font-bold text-white uppercase tracking-tight opacity-70">Contact</a>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
};

const CourseCard = ({ course, onClick }: { course: Course; onClick: () => void }) => {
  const Icon = IconMap[course.iconName] || Monitor;

  const levelColors = {
    Beginner: 'bg-blue-950 text-white ',
    Intermediate: 'bg-blue-950 text-white ',
    Advanced: 'bg-blue-950 text-white '
  };

  return (
    <motion.div 
      whileHover={{ y: -5, scale: 1.03 }}
      onClick={onClick}
      className="bg-black p-8 rounded-[2.5rem] border-2 border-black flex flex-col justify-between hover:border-neutral-700 text-white transition-all group h-full shadow-sm cursor-pointer hover:shadow-2xl hover:shadow-blue-900/20"
    >
      <div>
        <div className="flex justify-between items-start mb-6">
          <div className="w-12 h-12 bg-blue-950 rounded-2xl flex items-center justify-center group-hover:bg-blue-900 transition-colors text-white ">
            <Icon size={24} />
          </div>
          <span className={\`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider \${levelColors[course.level]}\`}>
            {course.level}
          </span>
        </div>
        <h3 className="text-2xl font-black text-white leading-tight mb-3 tracking-tight group-hover:text-black transition-colors">{course.title}</h3>
        <p className="text-white leading-relaxed text-sm mb-4 line-clamp-2">{course.description}</p>
      </div>
      <div className="flex items-center justify-between mt-auto pt-6 border-t border-white ">
        <div className="flex items-center gap-2 bg-black px-4 py-2 rounded-full group-hover:bg-black group-hover:text-yellow-400 transition-all text-yellow-400">
          <span className="text-[10px] font-black uppercase tracking-widest">Details</span>
          <ArrowRight size={14} />
        </div>
      </div>
    </motion.div>
  );
};

const CourseModal = ({ course, onClose }: { course: Course | null; onClose: () => void }) => {
  if (!course) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[60] flex items-center justify-center p-0 md:p-10">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-black backdrop-blur-sm"
        />
        <motion.div 
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative bg-white w-full h-full md:h-auto max-h-[100dvh] md:max-w-4xl rounded-2xl md:rounded-[3rem] overflow-hidden shadow-2xl flex flex-col md:flex-row transition-colors"
        >
          <div className="bg-black p-12 text-white md:max-w-xs flex flex-col justify-between">
            <div>
              <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center mb-8 shadow-xl text-black">
                {(() => {
                  const Icon = IconMap[course.iconName] || Monitor;
                  return <Icon size={32} />;
                })()}
              </div>
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4">Master Program</h4>
              <h2 className="text-4xl font-black leading-tight uppercase tracking-tighter mb-8">{course.title}</h2>
            </div>
            <button 
              onClick={onClose}
              className="mt-12 md:hidden w-full py-4 rounded-2xl bg-yellow-400 text-black shadow-lg hover:bg-yellow-500 font-bold uppercase text-xs tracking-widest"
            >
              Close Details
            </button>
          </div>
          
          <div className="p-8 pb-32 md:p-16 flex-1 overflow-y-auto">
            <button onClick={onClose} className="absolute top-8 right-8 text-black hover:text-black transition-colors hidden md:block">
              <X size={32} />
            </button>
            
            <section className="mb-12">
              <h5 className="text-xs font-black uppercase tracking-[0.3em] text-blue-900 mb-6">About Course</h5>
              <p className="text-xl text-black leading-relaxed font-medium">
                {course.description}
              </p>
            </section>
            
            <section className="mb-12">
              <h5 className="text-xs font-black uppercase tracking-[0.3em] text-blue-900 mb-8">Detailed Curriculum</h5>
              <div className="space-y-8">
                {course.modules.map((module, idx) => (
                  <div key={idx} className="bg-white rounded-[2rem] p-8 border border-black ">
                    <h6 className="text-lg font-black text-black uppercase tracking-tight mb-4 flex items-center gap-3">
                      <div className="w-2 h-2 bg-black rounded-full" />
                      {module.title}
                    </h6>
                    <ul className="grid sm:grid-cols-2 gap-3 pl-5">
                      {module.items.map((item, i) => (
                        <li key={i} className="text-sm font-bold text-black list-disc uppercase tracking-wider">
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
            
            <section>
              <h5 className="text-xs font-black uppercase tracking-[0.3em] text-blue-900 mb-8">Key Benefits</h5>
              <div className="grid sm:grid-cols-2 gap-6">
                {course.outcomes.map((item, i) => (
                  <div key={i} className="flex items-center gap-4 group">
                    <div className="w-8 h-8 rounded-full bg-blue-950 flex items-center justify-center text-white shrink-0 transition-all">
                      <CheckCircle2 size={16} />
                    </div>
                    <span className="font-bold text-black uppercase text-xs tracking-tight">{item}</span>
                  </div>
                ))}
              </div>
            </section>
            
            <div className="mt-16 pt-10 border-t border-black pb-8 md:pb-0 flex flex-wrap gap-4">
              <a 
                href="#contact" 
                onClick={onClose}
                className="px-10 py-5 bg-yellow-400 text-black hover:bg-yellow-500 rounded-2xl font-black text-sm flex-1 uppercase tracking-widest shadow-xl transition-all text-center"
              >
                Enroll Now
              </a>
              <button 
                onClick={() => {
                  if (navigator.share) {
                    navigator.share({
                      title: course.title,
                      text: course.description,
                      url: window.location.href,
                    }).catch(console.error);
                  } else {
                    prompt('Copy course link:', window.location.href);
                  }
                }}
                className="px-6 py-5 bg-transparent border-2 border-black text-black hover:bg-blue-950 hover:text-white hover:border-blue-950 rounded-2xl font-black text-sm uppercase tracking-widest shadow-xl transition-all flex items-center justify-center gap-3 shrink-0"
              >
                <Share2 size={20} /> Share
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
