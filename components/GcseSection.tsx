import React from 'react';
import { motion } from 'framer-motion';
import { Award, Globe, BookOpen, Lightbulb } from 'lucide-react';

const GcseSection: React.FC = () => {
  return (
    <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-violet-900/40 to-transparent pointer-events-none"></div>
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-fuchsia-600/20 rounded-full blur-3xl mix-blend-screen pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Left Column: Content */}
          <div className="space-y-8">


            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
              Access to <span> </span>
              <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-fuchsia-400">the most important new GCSE in a generation</span>
            </h2>

            <p className="text-xl text-slate-300 font-medium leading-relaxed">
              MVA students will be among the first globally to access the new International GCSE Global Skills Projects. A brand new GCSE that is designed to ensure that strong academic foundations are complemented by the real-world skills students increasingly need to thrive. Year 7 students will be able to complete a Foundation Course that will set them up for success in the International GCSE Global Skills Projects, which will be available to students in Year 8 and above. The International GCSE Global Skills Project is designed to be completed over a 12-24 month period, with students working on real-world projects that are assessed by industry experts.
            </p>
          </div>

          {/* Right Column: Visuals / Features */}
          <div className="relative">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm"
              >
                <div className="w-12 h-12 bg-violet-500/20 text-violet-400 rounded-2xl flex items-center justify-center mb-6">
                  <Globe size={24} />
                </div>
                <h4 className="text-xl font-bold mb-3">First Global Partner</h4>
                <p className="text-slate-400">MVA is the first Global Online School Partner to deliver this pioneering International GCSE.</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm sm:mt-12"
              >
                <div className="w-12 h-12 bg-fuchsia-500/20 text-fuchsia-400 rounded-2xl flex items-center justify-center mb-6">
                  <BookOpen size={24} />
                </div>
                <h4 className="text-xl font-bold mb-3">No Exams</h4>
                <p className="text-slate-400">The first non-examed based International GCSE, assessed entirely through structured, real-world projects.</p>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm"
              >
                <div className="w-12 h-12 bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-6">
                  <Lightbulb size={24} />
                </div>
                <h4 className="text-xl font-bold mb-4">Study route by location</h4>
                <div className="space-y-4 text-sm">
                  <div className="rounded-2xl border border-violet-400/30 bg-violet-500/10 p-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-violet-200 mb-1">Outside the UK</p>
                    <p className="font-semibold text-white">OxfordAQA International GCSE Global Skills Project</p>
                  </div>
                  <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 p-3">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-emerald-200 mb-1">Inside the UK</p>
                    <p className="font-semibold text-white">AQA Level 2 HPQ (GCSE equivalent)</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                whileHover={{ y: -5 }}
                className="bg-white/5 border border-white/10 p-8 rounded-3xl backdrop-blur-sm sm:mt-12"
              >
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-2xl flex items-center justify-center mb-6">
                  <Award size={24} />
                </div>
                <h4 className="text-xl font-bold mb-3">Formal Recognition</h4>
                <p className="text-slate-400">Sits alongside traditional subjects, integrating academic rigour with real-world outcomes.</p>
              </motion.div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default GcseSection;
