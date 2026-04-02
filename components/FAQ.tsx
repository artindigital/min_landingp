import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { FaqItem } from '../types';
import { motion, AnimatePresence } from 'framer-motion';

const faqs: FaqItem[] = [
  {
    question: "What does my child need to get started?",
    answer: "A device with internet access and curiosity. We use a browser-based learning management system that is compatible with most laptops and tablets. No special software downloads are required."
  },
  {
    question: "How much time should they expect to spend?",
    answer: "Most students spend 1 to 2 hours per week engaging with the content and projects. However, the programme is self-paced, so they can move faster or take their time depending on their schedule."
  },
  {
    question: "Is this included in the Minerva tuition?",
    answer: "Please contact the admissions office for specific details regarding tuition bundles. Generally, this partnership offers exclusive rates for enrolled Minerva students."
  },
  {
    question: "Can parents track progress?",
    answer: "Yes, parents receive periodic updates and students will have a portfolio of work they can share with you at the end of each module."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white">
      <div className="max-w-3xl mx-auto px-6">
        <h2 className="font-serif text-5xl md:text-6xl text-center mb-16 text-slate-900 font-bold">Common Questions</h2>
        <div className="space-y-6">
          {faqs.map((faq, idx) => (
            <div key={idx} className="bg-slate-50 rounded-2xl border-2 border-slate-100 overflow-hidden hover:border-violet-100 transition-colors">
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-slate-100/50 transition-colors"
              >
                <span className="font-bold text-lg text-slate-800 pr-4">{faq.question}</span>
                <span className={`flex items-center justify-center w-8 h-8 rounded-full transition-colors ${openIndex === idx ? 'bg-violet-100 text-violet-600' : 'bg-white border border-slate-200 text-slate-400'}`}>
                  {openIndex === idx ? <Minus size={18} /> : <Plus size={18} />}
                </span>
              </button>
              <AnimatePresence>
                {openIndex === idx && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 pt-0 text-slate-600 leading-relaxed font-medium">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;