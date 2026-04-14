import React from 'react';
import { User, CheckCircle } from 'lucide-react';

const InfoTabs: React.FC = () => {
  return (
    <section id="details" className="hidden bg-[#0C2F69] text-indigo-50 py-24 relative overflow-hidden">
      {/* Background patterns */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-indigo-900/50 to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10 space-y-32">
        
        {/* Section 1: Who is this for */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 order-2 lg:order-1">
            <div className="flex items-center gap-3 text-yellow-400 mb-2">
              <div className="p-2 bg-yellow-400/10 rounded-lg">
                <User size={24} />
              </div>
              <h3 className="text-sm font-bold uppercase tracking-widest">Who is this for?</h3>
            </div>
            <h4 className="font-serif text-4xl md:text-5xl leading-tight text-white font-bold">
              Designed for the <br/> <span className="text-yellow-400 italic">curious and the ambitious</span>
            </h4>
            
            <p className="text-indigo-200 text-xl leading-relaxed font-medium">
              The 8billionideas courses dive into key learning pillars, build essential skills, and spark curiosity. Each programme blends engaging concepts with expert-led delivery, virtual and on demand, for flexible, high-impact learning.
            </p>

            <div className="p-8 bg-indigo-900/50 rounded-3xl border border-indigo-800 backdrop-blur-sm">
               <h5 className="font-bold text-white mb-6 text-lg">Perfect if they want to:</h5>
               <ul className="space-y-4">
                 {[
                   "Build a unique portfolio of work",
                   "Stand out in university applications",
                   "Gain confidence in public speaking",
                   "Understand how the real world works"
                 ].map((item, i) => (
                   <li key={i} className="flex items-center gap-4 text-indigo-100 text-lg">
                     <CheckCircle size={22} className="text-green-400 shrink-0" />
                     <span>{item}</span>
                   </li>
                 ))}
               </ul>
            </div>
          </div>

          <div className="order-1 lg:order-2">
             <img 
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Confident student" 
              className="w-full h-[500px] object-cover rounded-[2.5rem] border-4 border-indigo-800/50 shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500"
            />
          </div>
        </div>

      </div>
    </section>
  );
};

export default InfoTabs;