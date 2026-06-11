import React from 'react';
import { LOCATION, ABOUT_US } from '../constants';
import { MapPin, Phone, Instagram, Map, ExternalLink, Share2, Award, Target, User } from 'lucide-react';
import { EnrollSection } from './EnrollSection';

export const ContactTab = ({ isDark, cart = [] }: { isDark?: boolean, cart?: string[] }) => {
  const shareApp = () => {
    const shareData = {
      title: 'Shriyam Computer Institute',
      text: 'Shriyam Computer Institute\n\nScan to visit our website & share with your friends - Professional computer courses at Shriyam Computer Institute.',
      url: window.location.origin
    };
    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      prompt('Copy Link:', shareData.url);
    }
  };

  return (
    <div className={`px-4 py-8 min-h-screen pb-32 transition-colors duration-300 ${isDark ? 'bg-slate-950' : 'bg-[#fafafa]'}`}>
      <h2 className={`text-3xl font-black mb-2 tracking-tight ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Contact & About</h2>
      <p className="text-gray-500 mb-8 text-sm">Reach out or learn more about Shriyam Computer Institute.</p>

      {/* About Us Card */}
      <div className={`rounded-[2.5rem] p-8 border border-black mb-10 overflow-hidden relative ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white shadow-xl shadow-black/5'}`}>
         <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-400/5 rounded-full -translate-y-16 translate-x-16" />
         
         <div className="flex items-center gap-4 mb-6">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-[#1b3266] text-yellow-400'}`}>
               <Award size={32} />
            </div>
            <div>
               <h3 className={`text-xl font-black leading-none ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>About Us</h3>
               <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">Shriyam Computer Institute</p>
            </div>
         </div>

         <div className="space-y-6 text-left mb-8">
            <div>
               <div className={`flex items-center gap-2 mb-2 ${isDark ? 'text-blue-400' : 'text-[#1b3266]'}`}>
                  <User size={16} className="shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Founder</span>
               </div>
               <a href={ABOUT_US.founderInsta} target="_blank" rel="noopener noreferrer" className="text-lg font-black text-yellow-400 hover:text-yellow-500 transition-colors">
                  {ABOUT_US.founder}
               </a>
            </div>

            <div>
               <div className={`flex items-center gap-2 mb-2 ${isDark ? 'text-blue-400' : 'text-[#1b3266]'}`}>
                  <Target size={16} className="shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Mission</span>
               </div>
               <p className={`text-sm font-medium leading-relaxed ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>
                 {ABOUT_US.goals}
               </p>
            </div>

            <div>
               <div className={`flex items-center gap-2 mb-2 ${isDark ? 'text-blue-400' : 'text-[#1b3266]'}`}>
                  <MapPin size={16} className="shrink-0" />
                  <span className="text-[10px] font-black uppercase tracking-[0.2em]">Our Presence</span>
               </div>
               <p className={`text-sm font-medium ${isDark ? 'text-slate-400' : 'text-gray-600'}`}>{ABOUT_US.location}</p>
            </div>
         </div>

         <div className={`pt-6 border-t ${isDark ? 'border-slate-800' : 'border-gray-50'} text-center mt-6`}>
            <p className="text-[9px] font-black text-gray-400 uppercase tracking-widest">
                © 2026 Shriyam Computer Institute Classes. Designed & Developed by {' '}
                <a href={ABOUT_US.developerInsta} target="_blank" rel="noopener noreferrer" className="text-yellow-500 hover:text-yellow-400 underline">
                    {ABOUT_US.developer}
                </a>{' '} All Rights Reserved.
            </p>
         </div>
      </div>

      {/* Socials Grid */}
      <div className="grid grid-cols-2 gap-4 mb-6">
         <a 
           href="https://www.instagram.com/shriyam_computer_classes" 
           target="_blank" 
           rel="noopener noreferrer"
           className={`p-5 rounded-3xl border flex flex-col items-center text-center transition-all active:scale-95 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}
         >
            <div className="w-12 h-12 bg-gradient-to-tr from-yellow-400 to-orange-500 rounded-2xl flex items-center justify-center text-white mb-3">
               <Instagram size={24} />
            </div>
            <span className={`text-xs font-black uppercase tracking-widest ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Instagram</span>
         </a>
         
         <a 
           href={`https://wa.me/91${LOCATION.phones[0]}`} 
           target="_blank" 
           rel="noopener noreferrer"
           className={`p-5 rounded-3xl border flex flex-col items-center text-center transition-all active:scale-95 ${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'}`}
         >
            <div className="w-12 h-12 bg-[#25D366] rounded-2xl flex items-center justify-center text-white mb-3 shadow-lg shadow-green-500/20">
               <svg viewBox="0 0 24 24" className="w-6 h-6 fill-white" xmlns="http://www.w3.org/2000/svg">
                 <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 .018 5.393 0 12.03c0 2.123.554 4.197 1.612 6.041l-1.712 6.25 6.389-1.677c1.78.969 3.784 1.48 5.823 1.481h.005c6.636 0 12.032-5.394 12.035-12.03a11.957 11.957 0 00-3.528-8.508z"/>
                </svg>
             </div>
             <span className={`text-xs font-black uppercase tracking-widest ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>WhatsApp</span>
         </a>
      </div>

      {/* Address Card */}
      <div className={`${isDark ? 'bg-slate-900 border-slate-800' : 'bg-white border-gray-100 shadow-sm'} rounded-[2.5rem] p-6 border mb-6`}>
         <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${isDark ? 'bg-slate-800 text-yellow-400' : 'bg-[#1b3266] text-yellow-400'}`}>
           <MapPin size={24} />
         </div>
         <h3 className={`text-xl font-black mb-2 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Our Campus</h3>
         <p className={`text-sm leading-relaxed mb-4 ${isDark ? 'text-slate-400' : 'text-[#1b3266]/70'}`}>
           {LOCATION.address}
         </p>
         <p className={`font-bold text-sm mb-6 ${isDark ? 'text-yellow-400' : 'text-[#1b3266]'}`}>
           {LOCATION.city}, Karnataka
         </p>
         
         <a 
            href="https://maps.app.goo.gl/XaJs2nQkJ6onRo6i7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-yellow-400 text-[#1b3266] py-4 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 active:scale-95 transition-all shadow-lg shadow-yellow-400/20"
         >
            <Map size={18} /> Open in Google Maps
         </a>
      </div>

      <h3 className={`text-xl font-black mb-4 px-2 ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>Call Us</h3>
      
      <div className="space-y-4">
         {LOCATION.phones.map(phone => (
           <a 
             key={phone}
             href={`tel:${phone}`}
             className={`block rounded-3xl p-4 border transition-all active:scale-95 ${isDark ? 'bg-slate-900 border-slate-800 shadow-xl' : 'bg-white border-gray-100 shadow-sm'}`}
           >
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-yellow-400 rounded-2xl flex items-center justify-center text-[#1b3266] shrink-0">
                 <Phone size={20} className="fill-[#1b3266]" />
               </div>
               <div className="flex-1">
                 <h4 className={`font-black text-lg ${isDark ? 'text-white' : 'text-[#1b3266]'}`}>+91 {phone}</h4>
                 <p className="text-gray-400 text-[10px] font-bold uppercase tracking-widest">Tap to call</p>
               </div>
               <div className="text-gray-300">
                 <ExternalLink size={18} />
               </div>
             </div>
           </a>
         ))}
      </div>

      <div className="mt-8 pb-1">
        <EnrollSection isDark={isDark} cart={cart} />
      </div>
    </div>
  );
};
