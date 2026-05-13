import React, { useState, ReactNode } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FaqItem {
  question: string;
  answer: string | ReactNode;
}

const faqs: FaqItem[] = [
  {
    question: "What does my child need to get started?",
    answer: "A device with internet access and curiosity. We use a browser-based learning management system that is compatible with most laptops and tablets. No special software downloads are required."
  },
  {
    question: "Does my child need to sit exams for the International GCSE?",
    answer: "There are no exams with the Oxford AQA International GCSE Global Skills project. It is entirely coursework based and everything will be assessed by 8billionideas internally and Oxford AQA externally."
  },
  {
    question: "How much time should students expect to spend on the programme each week?",
    answer: "It depends on the pathway option you choose: we recommend around 1-2 hours a week for Option 1 (Academy only), 2-3 hours for Option 2 (International GCSE only) and 3-4 hours for Option 3 (Full Programme). It's fully self-paced, so students can power through on a free Saturday or take it slow during exam weeks! No fixed deadlines and a relaxed weekly check-in with our facilitator if they'd like to join."
  },
  {
    question: "How does the Online Academy and the International GCSE work day to day for my child?",
    answer: "Students access all course materials through Canvas, the MVA learning platform. The curriculum is designed for flexibility, allowing students to work independently, complete tasks, and watch tutorials at their own pace. Each week, students attend a strutured lesson facilitated by 8billionideas. These sessions are vital for collaboration and real-time guidance."
  },
  {
    question: "What if a session is missed?",
    answer: 'If a student is unable to attend a live session, catching up is straightforward: Every session is recorded via Google Meet and recordings are saved into a dedicated folder that students can access at any time to review the material.'
  },
  {
    question: "Can my child join the International GCSE course later in the year? ",
    answer: 'Yes, students can join this GCSE at any point, completing the two years worth of GCSE content and be entered during the February - May examination diet. As all course content is hosted on Canvas, late joiners can catch up independently using previously released materials and tutorials.'
  },
  {
    question: "Is this included in the Minerva tuition?",
    answer: "The 8billionideas Online Academy and International GCSE are specially curated programmes, offered to MVA students through our partnership and  complement your child's existing MVA learning. As it's an optional enrichment rather than part of standard MVA tuition, it carries its own fee. Please refer to the pathway options above for full pricing."
  },
  {
    question: "Is there a registration deadline for the OxfordAQA qualification?",
    answer: 'Yes. To be registered for the Global Skills Project GCSE, students should be enrolled by February of their first academic year. The final registration cut-off for the current exam cycle is May of the student\'s presentation year (Year 2 of the GCSE programme). Beyond this point, students would be registered for the following academic year, in line with OxfordAQA deadlines. It is not recommended that Year 13 students under take this qualification, as well as students at certain points in the academic year who are in Year 10, 11 and 12.'
  },
  {
    question: "Is there a withdrawl policy?",
    answer: (
      <>
        Once a student commits to undertaking the International GCSE, please refer to our{' '}
        <a
          href="/Refund%20Policy_%208billionideas.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet-600 underline hover:text-violet-800 font-semibold transition-colors"
        >
          Refund Policy
        </a>
        .
      </>
    )
  },
  {
    question: "Do you have a safeguarding policy for the 8billionideas Online Academy?",
    answer: (
      <>
        Yes, safeguarding and student wellbeing are a key priority across all Online Academy programmes. You can view our full safeguarding policy here:{' '}
        <a
          href="/Safeguarding%20Policy_%20Online%20Academy_8bill.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-violet-600 underline hover:text-violet-800 font-semibold transition-colors"
        >
          Safeguarding Policy
        </a>
        .
      </>
    )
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