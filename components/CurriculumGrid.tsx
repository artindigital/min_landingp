import React from 'react';
import { Briefcase, Heart, Lightbulb, Users, Activity, Wallet } from 'lucide-react';

const pillars = [
  {
    title: "Entrepreneurship",
    icon: <Lightbulb size={28} />,
    desc: "Turning ideas into action. Learning to innovate and take calculated risks.",
    bg: "bg-rose-50",
    border: "border-rose-200",
    text: "text-rose-900",
    iconColor: "text-rose-600",
    hoverBorder: "hover:border-rose-400"
  },
  {
    title: "Careers",
    icon: <Briefcase size={28} />,
    desc: "Navigating the modern professional landscape with foresight.",
    bg: "bg-amber-50",
    border: "border-amber-200",
    text: "text-amber-900",
    iconColor: "text-amber-600",
    hoverBorder: "hover:border-amber-400"
  },
  {
    title: "Wellbeing",
    icon: <Heart size={28} />,
    desc: "Understanding mental health and emotional balance for sustainability.",
    bg: "bg-teal-50",
    border: "border-teal-200",
    text: "text-teal-900",
    iconColor: "text-teal-600",
    hoverBorder: "hover:border-teal-400"
  },
  {
    title: "Leadership",
    icon: <Users size={28} />,
    desc: "Inspiring others and managing team dynamics effectively.",
    bg: "bg-indigo-50",
    border: "border-indigo-200",
    text: "text-indigo-900",
    iconColor: "text-indigo-600",
    hoverBorder: "hover:border-indigo-400"
  },
  {
    title: "Health & Performance",
    icon: <Activity size={28} />,
    desc: "Optimizing physical state for peak mental performance.",
    bg: "bg-sky-50",
    border: "border-sky-200",
    text: "text-sky-900",
    iconColor: "text-sky-600",
    hoverBorder: "hover:border-sky-400"
  },
  {
    title: "Financial Literacy",
    icon: <Wallet size={28} />,
    desc: "Mastering the language of money, investing, and personal finance.",
    bg: "bg-emerald-50",
    border: "border-emerald-200",
    text: "text-emerald-900",
    iconColor: "text-emerald-600",
    hoverBorder: "hover:border-emerald-400"
  }
];

const CurriculumGrid: React.FC = () => {
  return (
    <section id="curriculum" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="mb-20 text-center">
        <div className="inline-block px-3 py-1 bg-slate-100 text-slate-600 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">The most future-focused curriculum</div>
        <h2 className="font-serif text-5xl md:text-6xl mb-6 text-slate-900 font-bold">Education for a lifetime</h2>
        <p className="text-slate-600 max-w-2xl mx-auto text-xl font-medium">
          8billionideas Online Academy offers six exclusive pillars designed to equip you with the toolkit for a successful, balanced life.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
        {pillars.map((pillar, idx) => (
          <div
            key={idx}
            className={`group relative overflow-hidden rounded-2xl p-6 border-2 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 ${pillar.bg} ${pillar.border} ${pillar.hoverBorder}`}
          >
            <div className="relative z-10 flex flex-col h-full justify-between gap-6">
              <div className={`opacity-100 transform group-hover:scale-110 transition-transform duration-500 origin-left p-3 bg-white rounded-xl w-fit shadow-sm ${pillar.iconColor}`}>
                {pillar.icon}
              </div>
              <div>
                <h3 className={`font-serif text-2xl mb-3 font-bold ${pillar.text}`}>{pillar.title}</h3>
                <p className={`text-slate-700 font-medium text-base leading-relaxed`}>
                  {pillar.desc}
                </p>
              </div>
            </div>
            {/* Decorative Circle */}
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-white opacity-40 rounded-full blur-2xl group-hover:opacity-60 transition-opacity"></div>
          </div>
        ))}
      </div>

      <div className="text-center">
        <a
          href="#pricing"
          className="inline-flex items-center justify-center px-8 py-4 bg-[#0d2f69] text-white rounded-full font-bold text-lg hover:bg-[#0a2453] transition-all shadow-xl hover:shadow-blue-900/20 hover:-translate-y-1"
        >
          See pricing
        </a>
      </div>
    </section>
  );
};

export default CurriculumGrid;