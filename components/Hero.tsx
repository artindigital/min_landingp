import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CalendarDays } from 'lucide-react';

const Hero: React.FC = () => {
  return (
    <section className="relative pt-40 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden bg-gradient-to-b from-indigo-50 via-purple-50 to-white">
      {/* Background Decor */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-yellow-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse"></div>
      <div className="absolute top-40 right-10 w-72 h-72 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-pulse delay-700"></div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left Column: Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, type: "spring" }}
            className="text-left"
          >


            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-slate-900 tracking-tight mb-6 font-bold">
              An International GCSE earned through two real projects
            </h1>

            <p className="text-lg md:text-xl text-slate-700 font-medium mb-4">
              For Minerva Virtual Academy (MVA) students in Years 9 to 11. Two assessed projects, no exam papers and a full OxfordAQA International GCSE.
            </p>

            <p className="text-base md:text-lg text-slate-600 mb-4">
              Students in Years 7 and 8 don't need to wait. They can start now with the 8billionideas GCSE Foundation Course, which prepares them for the OxfordAQA International GCSE Global Skills Projects.
            </p>

            <p className="text-sm font-semibold text-slate-600 mb-6">
              8billionideas is a teaching and learning partner for the International GCSE Global Skills Projects, developed by OxfordAQA.
            </p>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mb-7 text-sm font-bold text-slate-700">
              <span className="inline-flex items-center gap-2"><CalendarDays size={17} /> Next cohort starts: 11 January 2027</span>
              <span>Apply by: 8 January 2027</span>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://8billionideas.typeform.com/to/l8AmmTBr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#0d2f69] text-white rounded-full font-bold text-base hover:bg-[#0a2453] transition-all shadow-xl hover:shadow-blue-900/20 hover:-translate-y-1 group"
              >
                Enrol your child
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a href="#pathways" className="inline-flex items-center justify-center px-7 py-4 border border-slate-300 text-slate-800 rounded-full font-bold text-base hover:bg-white transition-colors">
                Compare the two pathways
              </a>
            </div>
          </motion.div>

          {/* Right Column: Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7, type: "spring" }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl" style={{ aspectRatio: '9/16', maxHeight: '640px' }}>
              <iframe
                src="https://www.youtube.com/embed/GlrG-RKVlkQ?autoplay=1&loop=1&playlist=GlrG-RKVlkQ&controls=0&rel=0&modestbranding=1"
                title="Minerva Virtual Academy and 8billionideas"
                allow="autoplay; encrypted-media"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;