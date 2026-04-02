import React from 'react';
import { PlayCircle, Award, Target } from 'lucide-react';

const DemoSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-50 border-t border-slate-200/60">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 font-bold mb-6">
            A demo of what your child will get access to
          </h2>
          <p className="text-xl text-slate-600 font-medium max-w-3xl mx-auto">
            Get an exclusive look at the interactive learning environment and resources available to every student in our program.
          </p>
        </div>

        <div className="relative aspect-video bg-slate-200 rounded-[2.5rem] shadow-2xl overflow-hidden border-4 border-white mb-16">
          <iframe 
            width="100%" 
            height="100%" 
            src="https://www.youtube.com/embed/YOUR_DEMO_VIDEO_ID" 
            title="Demo Video" 
            frameBorder="0" 
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          ></iframe>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-[#0d2f69]/10 text-[#0d2f69] rounded-2xl flex items-center justify-center mx-auto mb-6">
              <PlayCircle size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Immersive Content</h3>
            <p className="text-slate-600">Access to our high-quality, engaging video lessons and interactive exercises.</p>
          </div>
          <div className="text-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Award size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Expert Mentorship</h3>
            <p className="text-slate-600">Guidance from industry professionals and experienced educators every step of the way.</p>
          </div>
          <div className="text-center bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <div className="w-14 h-14 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Target size={28} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">Real-World Projects</h3>
            <p className="text-slate-600">Hands-on experience building skills that apply directly to future careers.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DemoSection;
