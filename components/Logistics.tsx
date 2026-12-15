import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Laptop, Users, Calendar } from 'lucide-react';

const Logistics: React.FC = () => {
  const items = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: "Flexible learning, with regular support",
      desc: "All lessons are delivered online through Canvas. We recommend one or two lessons a week, alongside guided learning tasks. An 8billionideas facilitator checks in regularly, and there are no fixed weekly deadlines. Students can work ahead on a quiet weekend or slow down during busy exam weeks.",
      color: "text-[#40b4a6]",
      bg: "bg-[#40b4a6]/10",
      border: "border-[#40b4a6]/20"
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: "Live sessions that fit the cohort",
      desc: "Live sessions run at a fixed time, confirmed with your cohort before term starts. Every session is recorded for anyone who can't attend. Students who join live get the most from the programme.",
      color: "text-[#ff7828]",
      bg: "bg-[#ff7828]/10",
      border: "border-[#ff7828]/20"
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: "Alongside other subjects",
      desc: "The qualification builds transferable skills that strengthen your child's learning across their other certificated subjects. Students start together and move through the course with classmates at the same stage, with flexibility to work at their own pace within the cohort.",
      color: "text-[#fea0f6]",
      bg: "bg-[#fea0f6]/10",
      border: "border-[#fea0f6]/20"
    },
    {
      icon: <Laptop className="w-6 h-6" />,
      title: "What your child needs",
      desc: "A laptop or tablet with internet access. Everything runs in a web browser, with nothing to download.",
      color: "text-[#ffd632]",
      bg: "bg-[#ffd632]/10",
      border: "border-[#ffd632]/20"
    }
  ];

  return (
    <section id="support" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">
            Learning and support
          </div>
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6">
            Self-paced learning, <br />
            <span className="italic text-slate-500 text-3xl md:text-4xl lg:text-5xl">with support along the way</span>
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
