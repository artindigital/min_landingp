import React, { useState, ReactNode } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface FaqItem {
  question: string;
  answer: string | ReactNode;
}

const faqs: FaqItem[] = [
  {
    question: "Which pathway is right for my child?",
    answer: "It depends on their year group. Students in Years 9 to 11 join Pathway 1 and start the International GCSE straight away. Students in Years 7 and 8 join Pathway 2: they start with the GCSE Foundation Course, then move on to the International GCSE in Year 9. The GCSE Foundation Course isn't offered beyond Year 8."
  },
  {
    question: "Are there exams, and how is the qualification graded?",
    answer: "There are no exam papers. Your child is assessed through two projects: an individual project in the first year and a group project in the second. The qualification is graded 9 to 1, like UK GCSEs, and OxfordAQA moderates a sample of each school's marked work."
  },
  {
    question: "How much does it cost, and how do payments and refunds work?",
    answer: (
      <>
        <p>The GCSE Foundation Course is £195 a year, paid in full when you enrol. The International GCSE is £395 a year: £195 when you enrol, then £200 30 days after your child's start date. Both are optional additions to your child's MVA studies, so they're priced separately from MVA tuition.</p>
        <p className="mt-3">OxfordAQA also charges a separate fee for registering and awarding the qualification. The amount and payment timing are to be confirmed.</p>
        <p className="mt-3">If paying on time is ever tricky, contact <a className="text-teal-800 underline" href="mailto:onlineacademy@8billionideas.com">onlineacademy@8billionideas.com</a> and we'll find a way that works for your family. If a payment passes its due date, we'll send a friendly reminder. If it's still outstanding seven days later, we'll pause your child's access until it's settled.</p>
        <p className="mt-3">For refund details, read our <a className="text-teal-800 underline" href="/Refund%20Policy_%208billionideas.pdf" target="_blank" rel="noopener noreferrer">Refund Policy</a>.</p>
      </>
    )
  },
  {
    question: "When can my child start?",
    answer: "The next cohort starts on 11 January 2027, and applications close on 8 January 2027. Later cohorts start on 25 January, 22 February, 15 March, 12 April, 26 April and 7 June 2027. Applications close on the Friday before each start date."
  },
  {
    question: "How much time does it take, and what if my child misses a session?",
    answer: "We recommend that students aim to complete one or two lessons a week, as well as their guided learning tasks. Learning is self-paced, so your child can fit it around their other studies. Live sessions run at a fixed time, confirmed with your cohort before the course starts, and every session is recorded so your child can catch up."
  },
  {
    question: "How will I know how my child is doing?",
    answer: "You'll receive regular progress updates and can arrange a conversation with your child's facilitator at any time. 8billionideas runs the programme and day-to-day support, and meets MVA regularly to review students' progress."
  },
  {
    question: "How do you support students with special educational needs and disabilities (SEND)?",
    answer: "When your child joins, we ask how they learn best, including any additional needs, so we can plan their support from the start. Lessons include learning support such as glossaries, sentence starters and summary tables, plus extension tasks for students who want to stretch themselves."
  },
  {
    question: "What happens if my child leaves MVA or stops after the first year?",
    answer: "We're confirming with OxfordAQA whether a student who leaves MVA can still complete the qualification through MVA, and whether a student who stops after the first year receives a certificate. If your child moves to another school that is a registered OxfordAQA centre, their work can be transferred."
  },
  {
    question: "How do you keep students safe online?",
    answer: (
      <>
        Every member of staff is vetted before working with students, and staff are not permitted to message students privately. All content is checked in advance for age suitability, every session is recorded, and any safeguarding concern is referred to our Designated Safeguarding Lead within 24 hours. Read our <a className="text-teal-800 underline" href="/safeguarding_8bill.pdf" target="_blank" rel="noopener noreferrer">Safeguarding Policy</a>.
      </>
    )
  },
  {
    question: "Who do I contact if I have questions?",
    answer: "Before or after you enrol, contact our team at onlineacademy@8billionideas.com. Once your child starts, you can also speak to their facilitator."
  }
];

const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faqs" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-12 text-slate-900 font-bold">Frequently asked questions</h2>
        <div className="grid lg:grid-cols-2 gap-5">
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