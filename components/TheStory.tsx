import React from 'react';
import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const TheStory: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
      {/* Background Decor */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-violet-600/20 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <div className="inline-block px-3 py-1 bg-white/10 text-violet-300 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider border border-white/10">
            The Story: Why we joined forces
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold mb-8 leading-tight">
            A shared vision for <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">future-ready education</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-300 leading-relaxed font-medium mb-6">
            Traditional education often leaves a gap between what students know and how they apply it. By combining MVA’s pioneering virtual environment with 8billionideas’ global expertise (reaching over 1 million students in 350 schools), we have created a bespoke pathway that prepares students for life, not just for tests.
          </p>
          <p className="text-lg md:text-xl text-slate-400 leading-relaxed">
            It’s a partnership built on trust, innovation, and a mutual commitment to putting the student’s future at the heart of everything we do.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Quote 1: Hugh Viney */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl relative"
          >
            <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5" />
            <div className="flex items-center gap-4 mb-8">
              <img 
                src="https://thepienews.b-cdn.net/wp-content/uploads/2025/02/Minerva_031e-484.jpg" 
                alt="Hugh Viney" 
                className="w-16 h-16 rounded-full object-cover border-2 border-violet-500"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-bold text-lg">Hugh Viney</h3>
                <p className="text-violet-400 text-sm">Founder & CEO, Minerva Virtual Academy</p>
              </div>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed italic">
              "We've always believed that education should adapt to the student, not the other way around. Partnering with 8billionideas allows us to bring world-class entrepreneurship and life skills directly into our virtual classrooms, giving our students an unparalleled advantage."
            </p>
          </motion.div>

          {/* Quote 2: David Harkin */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="bg-white/5 border border-white/10 p-8 md:p-10 rounded-3xl relative"
          >
            <Quote className="absolute top-8 right-8 w-12 h-12 text-white/5" />
            <div className="flex items-center gap-4 mb-8">
              <img 
                src="https://champions-speakers.co.uk/sites/default/files/2025-08/david%20harkin.jpg" 
                alt="David Harkin" 
                className="w-16 h-16 rounded-full object-cover border-2 border-fuchsia-500"
                referrerPolicy="no-referrer"
              />
              <div>
                <h3 className="font-bold text-lg">David Harkin</h3>
                <p className="text-fuchsia-400 text-sm">CEO, 8billionideas</p>
              </div>
            </div>
            <p className="text-slate-300 text-lg leading-relaxed italic">
              "Every child has the potential to change the world. By integrating our critical curriculum with MVA's innovative platform, we are equipping students with the confidence, creativity, and commercial intelligence they need to thrive in tomorrow's world."
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default TheStory;
