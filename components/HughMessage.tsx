import React from 'react';
import { Play } from 'lucide-react';

const HughMessage: React.FC = () => {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">
              Welcome
            </div>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 leading-tight">
              A message from <br />
              <span className="italic text-violet-600">Hugh</span>
            </h2>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl font-medium">
              We are incredibly excited to bring the 8billionideas curriculum to the Minerva Virtual Academy. 
              Watch the video to learn more about our partnership and what it means for your child's future.
            </p>
          </div>

          <div className="relative group">
            {/* Decorative background blur */}
            <div className="absolute -inset-4 bg-gradient-to-r from-violet-600/20 to-blue-600/20 rounded-[2.5rem] blur-2xl group-hover:from-violet-600/30 group-hover:to-blue-600/30 transition-all duration-500"></div>
            
            {/* Video Container */}
            <div className="relative rounded-[2rem] overflow-hidden border-4 border-white shadow-2xl bg-slate-900 aspect-video flex items-center justify-center">
              <a 
                href="https://youtube.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="absolute inset-0 flex items-center justify-center group/play cursor-pointer z-20"
              >
                <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl group-hover/play:scale-110 group-hover/play:bg-white transition-all duration-300">
                  <Play className="w-8 h-8 text-violet-600 ml-1" fill="currentColor" />
                </div>
              </a>
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                alt="Video Placeholder" 
                className="object-cover w-full h-full opacity-60 group-hover:opacity-70 transition-opacity duration-500"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HughMessage;
