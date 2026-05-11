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
    question: "Does my child need to sit exams for the International GCSE?",
    answer: "There are no exams with the Oxford AQA International GCSE Global Skills project. It is entirely coursework based and everything will be assessed by 8billionideas internally and Oxford AQA externally, via the MVA Exams Officer."
  },
  {
    question: "How much time should they expect to spend?",
    answer: "It depends on the pathway option you choose - we recommend around 3-4 hours per week for Option 1 , 1-2 hours for Option 2, and 2-3 hours for Option 3. It's fully self-paced, so students can power through on a free Saturday or take it slow during exam weeks : no live classes, no deadlines, just a rhythm that fits around your school and family life."
  },
  {
    question: "How does the Online Academy and the International GCSE work day to day for my child?",
    answer: "Students access all course materials through Canvas, the MVA learning platform. The curriculum is designed for flexibility, allowing students to work independently, complete tasks, and watch tutorials at their own pace. Each week, students attend a strutured lesson facilitated by 8billionideas. These sessions are vital for collaboration and real-time guidance.."
  },
  {
    question: "What if a session is missed?",
    answer: 'If a student is unable to attend a live session, catching up is straightforward: Every session is recorded via Google Meet and recordings are saved into a dedicated folder that students can access at any time to review the material.'
  },
  {
    question: "Can my child join the International GCSE course later in the year? ",
    answer: 'Yes, students can join the programme later in the academic year, but there are important deadlines to consider regarding exam registration and fees: <br> Self-Paced Catch-up: As course content and tutorials are hosted on Canvas, late joiners can work through missed materials independently to catch up with the cohort. Registration Deadlines: To be entered for exams without penalty, students must be enrolled by February??? \n  Late Fees: Enrolments processed after January will incur a late entry fee, as determined by the exam board (Oxford AQA).?? \n Final Cut-off Date: For the current exam cycle, the final date to join is [Insert Date]. Beyond this point, students will be registered for the following year’s exam series to ensure they have sufficient time to cover the curriculum.?? It is not recommended that Year 13 studnets understaken this qualification, as well as students at certain points in the academic year who are in Year 10, 11 and 12.'
  },
  {
    question: "Is this included in the Minerva tuition?",
    answer: "The 8billionideas Online Academy and InternationalGCSE are specially curated programmes, offered to MVA students through our partnership and  complement your child's existing MVA learning. As it's an optional enrichment rather than part of standard MVA tuition, it carries its own fee. Please refer to the pathway options above for full pricing."
  },
  {
    question: "Is there a withdrawl policy?",
    answer: "Once a student commits to undertaking the International GCSE: LINK to Withdrawal Policy doc."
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