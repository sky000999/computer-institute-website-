import React, { useState } from 'react';
import { Send, User as UserIcon, Phone as PhoneIcon, BookOpen, Clock, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { COURSES } from '../constants';

export const EnrollSection = ({ isDark, cart = [], customText }: { isDark?: boolean, cart?: string[], customText?: string }) => {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    email: '',
    qualification: '',
    prevKnowledge: '', // Yes/No
    prevKnowledgeSpecify: '',
    howFound: '', // 1 Students, 2 social media, 3 hording/banner/poster, 4 Other
    howFoundOther: '',
    refName: '',
    refPhone: '',
    refQual: '',
    refAddress: '',
    confused: false,
    selectedCourses: [] as string[]
  });

  // Pre-select cart items when opening form
  const handleOpenForm = () => {
    const cartCourseTitles = COURSES.filter(c => cart.includes(c.id)).map(c => c.title);
    setFormData(prev => ({ ...prev, selectedCourses: cartCourseTitles }));
    setShowForm(true);
  };

  const toggleCourse = (title: string) => {
    setFormData(prev => ({
      ...prev,
      selectedCourses: prev.selectedCourses.includes(title)
        ? prev.selectedCourses.filter(t => t !== title)
        : [...prev.selectedCourses, title]
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const coursesString = formData.selectedCourses.length > 0 
      ? formData.selectedCourses.join(', ')
      : (formData.confused ? 'Confused to choose course' : 'Not specified');
    
    // Systematic bold formatting
    const text = `*Inquiry Form*\n\n` +
                 `*Name:* ${formData.name}\n` +
                 `*Address:* ${formData.address}\n` +
                 `*Phone:* ${formData.phone}\n` +
                 `*Email:* ${formData.email || 'N/A'}\n` +
                 `*Qualification:* ${formData.qualification || 'N/A'}\n` +
                 `*Previous Knowledge:* ${formData.prevKnowledge || 'N/A'} ${formData.prevKnowledgeSpecify ? `(${formData.prevKnowledgeSpecify})` : ''}\n` +
                 `*How Known:* ${formData.howFound || 'N/A'}${formData.howFoundOther ? ` (${formData.howFoundOther})` : ''}\n` +
                 `*Interested Courses:* ${coursesString}\n\n` +
                 `*Reference*\n` +
                 `*Name:* ${formData.refName || 'N/A'}\n` +
                 `*Phone:* ${formData.refPhone || 'N/A'}\n` +
                 `*Qualification:* ${formData.refQual || 'N/A'}\n` +
                 `*Address:* ${formData.refAddress || 'N/A'}\n\n` +
                 `(Sent from website)`;
                 
    const encoded = encodeURIComponent(text);
    window.open(`https://wa.me/918431837778?text=${encoded}`, '_blank');
  };

  return (
    <div className="px-4 py-4 mt-6 mb-0">
      <div className={`${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-xl shadow-black/5'} rounded-[2.5rem] p-6 sm:p-8 border text-center relative overflow-hidden`}>
        {/* Decor */}
        <div className="absolute -top-12 -right-12 w-32 h-32 bg-yellow-400/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-blue-400/10 rounded-full blur-3xl" />

        <div className="relative">
          <div className="w-16 h-16 bg-yellow-400 rounded-2xl flex items-center justify-center text-[#1b3266] mx-auto mb-6 shadow-lg shadow-yellow-400/20 rotate-3">
             <BookOpen size={32} />
          </div>
          
          <h2 className={`text-3xl font-black mb-3 tracking-tight ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>
            READY TO ACCELERATE?
          </h2>
          <p className="text-gray-500 text-sm mb-8 leading-relaxed max-w-[240px] mx-auto font-medium">
            {customText || "A journey of a thousand miles begins with a single step."}
          </p>

          <button 
            onClick={handleOpenForm}
            className="w-full bg-yellow-400 text-[#1b3266] py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-yellow-400/20 active:scale-95 transition-all hover:translate-y-[-2px]"
          >
            Enroll Now
          </button>
        </div>
      </div>

      <AnimatePresence>
        {showForm && (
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
              className={`${isDark ? 'bg-slate-900 shadow-2xl' : 'bg-white'} w-full max-w-md rounded-[2.5rem] flex flex-col max-h-[90dvh] relative overflow-hidden`}
            >
              <div className="p-8 pb-4">
                <button 
                  onClick={() => setShowForm(false)}
                  className={`absolute top-6 right-6 w-10 h-10 rounded-full flex items-center justify-center border transition-colors z-10 ${isDark ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-gray-100 border-gray-200 text-gray-500'}`}
                >
                  ✕
                </button>

                <h2 className={`text-2xl font-black mb-1 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Enroll Today</h2>
                <p className="text-gray-500 text-xs mb-6 font-bold uppercase tracking-widest">Digital Future Awaits</p>
              </div>

              <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto px-8 pb-8 space-y-6 scrollbar-hide">
                <div className="space-y-4">
                    <input required type="text" placeholder="Full Name*" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
                    <input required type="text" placeholder="Address*" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
                    <input required type="tel" placeholder="Phone Number*" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} />
                    <input type="email" placeholder="E-mail Id" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />
                    <input type="text" placeholder="Qualification" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.qualification} onChange={e => setFormData({...formData, qualification: e.target.value})} />
                    
                    <div className="p-4 border rounded-2xl">
                        <label className="text-xs font-bold mb-2 block">Previous Knowledge of Computer</label>
                        <div className="flex gap-4">
                           <label><input type="radio" value="YES" checked={formData.prevKnowledge === 'YES'} onChange={e => setFormData({...formData, prevKnowledge: e.target.value})} /> YES</label>
                           <label><input type="radio" value="NO" checked={formData.prevKnowledge === 'NO'} onChange={e => setFormData({...formData, prevKnowledge: e.target.value})} /> NO</label>
                        </div>
                        {formData.prevKnowledge === 'YES' && <input type="text" placeholder="If Yes Please Specify" className={`w-full mt-2 p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.prevKnowledgeSpecify} onChange={e => setFormData({...formData, prevKnowledgeSpecify: e.target.value})} />}
                    </div>

                    <div className="p-4 border rounded-2xl">
                        <label className="text-xs font-bold mb-2 block">How You Know About us?</label>
                        <select className={`w-full p-4 rounded-2xl ${isDark ? 'bg-slate-800 text-white' : 'bg-gray-50'}`} value={formData.howFound} onChange={e => setFormData({...formData, howFound: e.target.value})}>
                            <option value="">Select Option</option>
                            <option value="1 Students">1 Students</option>
                            <option value="2 social media">2 social media</option>
                            <option value="3 hording/banner/poster">3 hording/banner/poster</option>
                            <option value="4 Other">4 Other</option>
                        </select>
                        {formData.howFound === '4 Other' && <input type="text" placeholder="Please Specify" className={`w-full mt-2 p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.howFoundOther} onChange={e => setFormData({...formData, howFoundOther: e.target.value})} />}
                    </div>

                    <div className="p-4 border rounded-2xl space-y-2">
                        <label className="text-xs font-bold block">Reference</label>
                        <input type="text" placeholder="Reference Name" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.refName} onChange={e => setFormData({...formData, refName: e.target.value})} />
                        <input type="tel" placeholder="Reference Contact No" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.refPhone} onChange={e => setFormData({...formData, refPhone: e.target.value})} />
                        <input type="text" placeholder="Reference Qualification" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.refQual} onChange={e => setFormData({...formData, refQual: e.target.value})} />
                        <input type="text" placeholder="Reference Address" className={`w-full p-4 rounded-2xl text-sm ${isDark ? 'bg-slate-800 border-slate-700 text-white' : 'bg-gray-50 border-gray-100'}`} value={formData.refAddress} onChange={e => setFormData({...formData, refAddress: e.target.value})} />
                    </div>

                    <label className="flex items-center gap-2 text-xs font-bold">
                        <input type="checkbox" checked={formData.confused} onChange={e => setFormData({...formData, confused: e.target.checked})} /> Confused to choose course?
                    </label>

                    <div>
                      <label className={`text-[10px] font-black uppercase tracking-widest mb-2 block px-2 ${isDark ? 'text-slate-500' : 'text-gray-400'}`}>Select Courses (Multiple)</label>
                      <div className="grid grid-cols-1 gap-2">
                      {COURSES.map(course => {
                          const isSelected = formData.selectedCourses.includes(course.title);
                          return (
                            <button
                              key={course.id}
                              type="button"
                              onClick={() => toggleCourse(course.title)}
                              className={`px-4 py-3 rounded-xl text-left text-xs font-bold transition-all border flex items-center justify-between ${
                                isSelected 
                                  ? (isDark ? 'bg-yellow-400 text-[#1b3266] border-yellow-400' : 'bg-[#1b3266] text-white border-[#1b3266]') 
                                  : (isDark ? 'bg-slate-800 border-slate-700 text-slate-400' : 'bg-white border-gray-100 text-gray-500')
                              }`}
                            >
                              <span>{course.title}</span>
                              {isSelected && <CheckCircle2 size={14} />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                </div>

                <div className="pt-2 sticky bottom-0 bg-inherit">
                  <button 
                    type="submit"
                    disabled={formData.selectedCourses.length === 0}
                    className="w-full bg-[#1b3266] text-white py-5 rounded-2xl font-black text-xs uppercase tracking-[0.2em] shadow-xl shadow-[#1b3266]/20 active:scale-95 transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:active:scale-100"
                  >
                    Send to WhatsApp <Send size={16} />
                  </button>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
