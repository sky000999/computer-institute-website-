import React from 'react';
import { LOCATION } from '../constants';
import { MapPin, Phone, Send, Map } from 'lucide-react';

export const ContactTab = () => {
  return (
    <div className="px-4 py-8 bg-[#fafafa] min-h-screen pb-32">
      <h2 className="text-3xl font-black text-[#1e3a8a] mb-2 tracking-tight">Contact</h2>
      <p className="text-gray-500 mb-8 text-sm">Reach out or visit us in person.</p>

      <div className="bg-white rounded-[2rem] p-6 shadow-sm border border-gray-100 mb-6">
         <div className="w-12 h-12 bg-[#1e3a8a] rounded-xl flex items-center justify-center text-yellow-400 mb-4">
           <MapPin size={24} />
         </div>
         <h3 className="text-xl font-black text-[#1e3a8a] mb-2">Our Campus</h3>
         <p className="text-[#1e3a8a]/70 text-sm leading-relaxed mb-4">
           {LOCATION.address}
         </p>
         <p className="text-[#1e3a8a] font-bold text-sm mb-6">
           {LOCATION.city}, Karnataka
         </p>
         
         <a 
            href="https://maps.app.goo.gl/XaJs2nQkJ6onRo6i7" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-full bg-yellow-400 text-[#1e3a8a] py-3 rounded-xl font-bold flex items-center justify-center gap-2 active:scale-95 transition-transform"
         >
            <Map size={18} /> Open in Maps
         </a>
      </div>

      <h3 className="text-xl font-black text-[#1e3a8a] mb-4">Call Us</h3>
      
      <div className="space-y-4">
         {LOCATION.phones.map(phone => (
           <a 
             key={phone}
             href={`tel:${phone}`}
             className="block bg-white rounded-3xl p-4 border border-gray-100 shadow-sm active:scale-95 transition-transform"
           >
             <div className="flex items-center gap-4">
               <div className="w-12 h-12 bg-yellow-400 rounded-xl flex items-center justify-center text-[#1e3a8a] shrink-0">
                 <Phone size={20} className="fill-[#1e3a8a]" />
               </div>
               <div className="flex-1">
                 <h4 className="font-black text-[#1e3a8a] text-lg">+91 {phone}</h4>
                 <p className="text-gray-400 text-xs">Tap to call</p>
               </div>
               <div className="text-gray-300">
                 <Phone size={20} />
               </div>
             </div>
           </a>
         ))}
      </div>
    </div>
  );
};
