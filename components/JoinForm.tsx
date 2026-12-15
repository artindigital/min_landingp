import React from 'react';
import { ArrowRight, Mail } from 'lucide-react';

const JoinForm: React.FC = () => {
  return (
    <section id="enrol" className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-3xl mb-10">
          <p className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">Applications open</p>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 font-bold mb-4">How to enrol</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            The next cohort starts 11 January 2027. Apply by 8 January 2027.
          </p>
        </header>

        <div className="grid lg:grid-cols-[1.5fr_1fr] gap-10 items-start">
          <div>
            <ol className="space-y-5">
              <li className="flex gap-4 border-t border-slate-200 pt-5">
                <span className="font-serif text-2xl font-bold text-teal-700">01</span>
                <p className="text-slate-700 leading-relaxed">Choose your child's pathway and complete the short registration form.</p>
              </li>
              <li className="flex gap-4 border-t border-slate-200 pt-5">
                <span className="font-serif text-2xl font-bold text-teal-700">02</span>
                <p className="text-slate-700 leading-relaxed">Pay £195 to confirm their place. For the International GCSE, this is the first of two payments; for the Foundation Course, it is the full yearly fee.</p>
              </li>
              <li className="flex gap-4 border-t border-slate-200 pt-5">
                <span className="font-serif text-2xl font-bold text-teal-700">03</span>
                <p className="text-slate-700 leading-relaxed">Receive your confirmation email. Your child starts with their cohort on its start date.</p>
              </li>
            </ol>

            <a href="https://8billionideas.typeform.com/to/l8AmmTBr" target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#0d2f69] text-white font-bold rounded-full hover:bg-[#0a2453] transition-colors">
              Enrol your child <ArrowRight size={18} />
            </a>

          </div>

          <aside className="border-l-2 border-teal-600 pl-6 py-2">
            <h3 className="font-bold text-xl text-slate-900 mb-3">Have a question first?</h3>
            <p className="text-slate-600 mb-4">Email us and we'll help you choose the right pathway.</p>
            <a href="mailto:onlineacademy@8billionideas.com" className="inline-flex items-center gap-2 text-[#0d2f69] font-bold hover:underline">
              <Mail size={18} /> onlineacademy@8billionideas.com
            </a>
          </aside>
        </div>
      </div>
    </section>
  );
};

export default JoinForm;