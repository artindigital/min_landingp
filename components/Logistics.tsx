import React from 'react';
import { motion } from 'framer-motion';
import { HelpCircle, Star, Users, Monitor, Calendar, CreditCard } from 'lucide-react';

const Logistics: React.FC = () => {
  const items = [
    {
      icon: <HelpCircle className="w-6 h-6" />,
      title: "What is it?",
      desc: "Prime access to six accredited programmes per year and the opportunity to study for an International GCSE in Global Skills . Students pick the pathway that best suits their needs and work through high-energy modules at their own pace, supported by live bi-weekly check-ins.",
      color: "text-[#40b4a6]",
      bg: "bg-[#40b4a6]/10",
      border: "border-[#40b4a6]/20"
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "Why sign up?",
      desc: "Your child will build a digital portfolio of work, earn digital certificates for every module, and take part in termly showcases to celebrate their achievements.",
      color: "text-[#ff7828]",
      bg: "bg-[#ff7828]/10",
      border: "border-[#ff7828]/20"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Who is it for?",
      desc: "Specifically designed for MVA students in Years 7 to 13 who want an extra edge in their personal development.",
      color: "text-[#fea0f6]",
      bg: "bg-[#fea0f6]/10",
      border: "border-[#fea0f6]/20"
    },
    {
      icon: <Monitor className="w-6 h-6" />,
      title: "Where is it accessed?",
      desc: "Fully integrated into Canvas. It’s a seamless part of the MVA learning ecosystem.",
      color: "text-[#ffd632]",
      bg: "bg-[#ffd632]/10",
      border: "border-[#ffd632]/20"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "When does it start?",
      desc: "Our first cohort begins in June 2026. Register your interest now to secure your child's place.",
      color: "text-[#277ba6]",
      bg: "bg-[#277ba6]/10",
      border: "border-[#277ba6]/20"
    },
    {
      icon: <CreditCard className="w-6 h-6" />,
      title: "How much does it cost?",
      desc: "Depending on the pathway chosen, your child will pay between £295 and £495 for the full academic year, including all modules, access to the International GCSE content, certificates, and showcase events.",
      color: "text-[#40b4a6]",
      bg: "bg-[#40b4a6]/10",
      border: "border-[#40b4a6]/20"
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
