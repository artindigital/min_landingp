import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Star, Users, Monitor, Calendar, CreditCard } from 'lucide-react';

const Logistics: React.FC = () => {
  const items = [
    {
      icon: <HelpCircle className="w-6 h-6" />,
      title: "What is it?",
      desc: "A 30-week annual programme consisting of six 5-week accredited projects. Students work through high-energy modules at their own pace, supported by live bi-weekly check-ins.",
      color: "text-blue-600",
      bg: "bg-blue-50",
      border: "border-blue-100"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Why sign up?",
      desc: "Your child will build a digital portfolio of work, earn digital certificates for every module, and take part in termly showcases to celebrate their achievements.",
      color: "text-amber-600",
      bg: "bg-amber-50",
      border: "border-amber-100"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Who is it for?",
      desc: "Specifically designed for MVA students in Years 7 to 13 who want an extra edge in their personal development.",
      color: "text-emerald-600",
      bg: "bg-emerald-50",
      border: "border-emerald-100"
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Where is it accessed?",
      desc: "Fully integrated into Canvas. It’s a seamless part of the MVA learning ecosystem.",
      color: "text-violet-600",
      bg: "bg-violet-50",
      border: "border-violet-100"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "When does it start?",
      desc: "Our first cohort begins in March 2026. Register your interest before the Easter break to secure a place.",
      color: "text-rose-600",
      bg: "bg-rose-50",
      border: "border-rose-100"
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "How much does it cost?",
      desc: "$500 for the full academic year, including all modules, certificates, and showcase events.",
      color: "text-slate-600",
      bg: "bg-slate-100",
      border: "border-slate-200"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">
            At a glance
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            The logistics: <br />
            <span className="italic text-slate-500 text-3xl md:text-4xl lg:text-5xl">Everything you need to know</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className={`bg-white p-8 rounded-3xl border-2 ${item.border} shadow-sm hover:shadow-md transition-all`}
            >
              <div className={`${item.bg} ${item.color} w-14 h-14 rounded-2xl flex items-center justify-center mb-6`}>
                {item.icon}
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-slate-600 font-medium leading-relaxed">
                {item.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Logistics;
