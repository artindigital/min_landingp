import React from 'react';
import { motion } from 'framer-motion';
import { Brain, TrendingUp, ShieldCheck, Zap } from 'lucide-react';

const WhyNow: React.FC = () => {
  const features = [
    {
      icon: <Brain className="w-7 h-7" />,
      title: "Think Independently",
      desc: "Move beyond rote learning. Learn to ask the hard questions.",
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-100",
      hover: "hover:border-rose-300"
    },
    {
      icon: <Zap className="w-7 h-7" />,
      title: "Solve Real Problems",
      desc: "Tackle ambiguous, real-world challenges with confidence.",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100",
      hover: "hover:border-amber-300"
    },
    {
      icon: <TrendingUp className="w-7 h-7" />,
      title: "Lead Confidently",
      desc: "Develop the soft skills required to inspire and guide others.",
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-100",
      hover: "hover:border-violet-300"
    },
    {
      icon: <ShieldCheck className="w-7 h-7" />,
      title: "Stay Resilient",
      desc: "Build the mental fortitude to navigate a changing world.",
      color: "text-teal-600",
      bg: "bg-teal-50",
      border: "border-teal-100",
      hover: "hover:border-teal-300"
    }
  ];

  return (
    <section id="about" className="pt-24 pb-8 bg-white">
      <div className="max-w-7xl mx-auto px-6">


        <div>
          <div className="mb-10 text-center">
            <h3 className="text-2xl font-bold text-slate-900">
              Your child will learn how to...
            </h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((item, idx) => (
              <motion.div
                key={idx}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className={`p-6 bg-white border-2 rounded-3xl transition-colors duration-300 shadow-sm ${item.border} ${item.hover}`}
              >
                <div className={`${item.color} ${item.bg} w-14 h-14 rounded-2xl flex items-center justify-center mb-5 mx-auto`}>
                  {item.icon}
                </div>
                <h3 className="font-serif text-xl text-slate-900 mb-2 font-bold text-center">{item.title}</h3>
                <p className="text-slate-600 font-medium leading-relaxed text-sm text-center">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyNow;