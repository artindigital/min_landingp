import React from 'react';
import { Rocket, Stethoscope, Palette, Wrench, GraduationCap, Star, Trophy, FlaskConical } from 'lucide-react';
import { motion } from 'framer-motion';

const BuiltForEveryDream: React.FC = () => {
  const dreams = [
    { icon: <Rocket className="text-blue-500" size={24} />, label: "Startup Founder", bg: "bg-blue-50" },
    { icon: <Stethoscope className="text-rose-500" size={24} />, label: "Doctor", bg: "bg-rose-50" },
    { icon: <Palette className="text-purple-500" size={24} />, label: "Artist", bg: "bg-purple-50" },
    { icon: <Wrench className="text-emerald-500" size={24} />, label: "Engineer", bg: "bg-emerald-50" },
    { icon: <Trophy className="text-amber-500" size={24} />, label: "Professional Athlete", bg: "bg-amber-50" },
    { icon: <FlaskConical className="text-cyan-500" size={24} />, label: "Scientist", bg: "bg-cyan-50" },
  ];

  return (
    <section id="dream" className="py-24 bg-slate-50 relative overflow-hidden">
        {/* Background blobs for subtle depth */}
        <div className="absolute top-20 left-0 w-96 h-96 bg-green-100/50 rounded-full blur-3xl -translate-x-1/2"></div>
        <div className="absolute bottom-20 right-0 w-96 h-96 bg-blue-100/50 rounded-full blur-3xl translate-x-1/2"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Content */}
          <div className="order-2 lg:order-1">
             <div className="flex items-center gap-2 mb-4 text-slate-500 font-bold text-xs tracking-widest uppercase">
                <GraduationCap size={16} />
                <span>Who is this for?</span>
             </div>
             
             <h2 className="font-serif text-5xl md:text-6xl text-slate-900 mb-6 font-bold leading-tight">
                Built for every dream
             </h2>
             
             <p className="text-lg text-slate-600 leading-relaxed mb-6">
                This programme is for all students in Years 7 to 11 at Minerva Virtual Academy.
             </p>
             
             <p className="text-lg text-slate-600 leading-relaxed mb-10">
                Whether your child dreams of becoming a startup founder, a doctor, an artist, an athlete, or a scientist, these programmes are built to equip them with the critical life skills to thrive in any future.
             </p>

             <div className="grid sm:grid-cols-2 gap-4 mb-10">
                {dreams.map((dream, idx) => (
                    <motion.div 
                        key={idx}
                        whileHover={{ scale: 1.03 }}
                        className="flex items-center gap-4 p-4 bg-white rounded-2xl shadow-sm border border-slate-100"
                    >
                        <div className={`p-3 rounded-xl ${dream.bg}`}>
                            {dream.icon}
                        </div>
                        <span className="font-bold text-slate-800">{dream.label}</span>
                    </motion.div>
                ))}
             </div>

             <div className="bg-amber-100/60 p-5 rounded-2xl border border-amber-200 flex items-center gap-4">
                <Star className="text-amber-500 fill-amber-500" size={24} />
                <span className="font-bold text-slate-800">Critical life skills for any future path</span>
             </div>
          </div>

          {/* Right Column: Image */}
          <div className="order-1 lg:order-2 relative">
             <motion.div 
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative rounded-[2.5rem] overflow-hidden shadow-2xl border-4 border-white"
             >
                <img 
                    src="https://images.unsplash.com/photo-1610484826967-09c5720778c7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                    alt="Young boy learning on a laptop at a desk" 
                    className="w-full h-auto object-cover"
                />
             </motion.div>

             {/* Badge */}
             <motion.div 
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, type: 'spring' }}
                className="absolute -top-6 -left-6 bg-blue-600 text-white p-6 rounded-3xl shadow-xl z-20"
             >
                <span className="block text-xs font-bold opacity-80 uppercase tracking-wider mb-1">Years</span>
                <span className="block text-4xl font-serif font-bold">7-11</span>
             </motion.div>

             {/* Decorative Elements */}
             <div className="absolute top-10 right-10 w-20 h-20 bg-yellow-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
             <div className="absolute bottom-10 left-10 w-20 h-20 bg-purple-400 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default BuiltForEveryDream;