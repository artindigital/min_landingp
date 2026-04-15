import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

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
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 text-sm font-bold tracking-wide uppercase text-indigo-700 bg-white shadow-sm rounded-full border border-indigo-100"
            >
              <Sparkles size={14} className="text-yellow-500 fill-yellow-500" />
              Exciting New Partnership
            </motion.div>

            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.1] text-slate-900 tracking-tight mb-6 font-bold">
              Empowering the next generation of <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-violet-600 via-fuchsia-500 to-rose-500">world-changers</span>
            </h1>

            <p className="text-lg md:text-xl text-slate-700 font-medium mb-4">
              MVA partners with 8billionideas to bring the award-winning critical curriculum to our students. Enrol your child into a structured programme that builds real-world skills, confidence, and direction, while also giving them access to the International GCSE Global Skills Project.
            </p>

            <div>
              <a
                href="https://8billionideas.typeform.com/to/l8AmmTBr"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-[#0d2f69] text-white rounded-full font-bold text-lg hover:bg-[#0a2453] transition-all shadow-xl hover:shadow-blue-900/20 hover:-translate-y-1 group"
              >
                Get Started Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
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
            <div className="relative rounded-3xl overflow-hidden shadow-2xl aspect-[4/5] md:aspect-square lg:aspect-[4/5]">
              <img
                src="https://images.pexels.com/photos/4144929/pexels-photo-4144929.jpeg"
                alt="Student engaged in active, creative work"
                className="object-cover w-full h-full"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent mix-blend-multiply"></div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Hero;