import React from 'react';

const GcseSection: React.FC = () => {
  return (
    <section id="schools" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-5">Schools already taking part</h2>
          <p className="text-lg text-slate-300 leading-relaxed">
            MVA is the first global online school to offer the International GCSE Global Skills Projects, developed by OxfordAQA.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed mt-4">
            Students are already taking part at schools across the Middle East, Europe, the Americas and Asia, including in the UAE, Qatar, Spain, Portugal, Italy, Switzerland, Panama and China.
          </p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <blockquote className="p-7 md:p-9 border border-white/15 bg-white/5 rounded-2xl">
            <p className="text-lg leading-relaxed text-white">
              "Partnering with 8billionideas reflects OxfordAQA's commitment to preparing students not just for exams, but for the world beyond them."
            </p>
            <footer className="mt-5 text-sm font-semibold text-slate-300">Jennifer Duggan, Head of International Qualifications, OxfordAQA</footer>
          </blockquote>
          <blockquote className="p-7 md:p-9 border border-white/15 bg-white/5 rounded-2xl">
            <p className="text-lg leading-relaxed text-white">
              "Families immediately saw the value of developing these essential skills while working towards a GCSE from a recognised examination board. With the vast majority of our Year 9 students signing up to complete the GCSE qualification, the enthusiasm from students and parents has been phenomenal."
            </p>
            <footer className="mt-5 text-sm font-semibold text-slate-300">Julia Maltby, Deputy Head of Secondary, Dubai British School Emirates Hills</footer>
          </blockquote>
        </div>

        <div className="mt-14 border-t border-white/15 pt-10 grid lg:grid-cols-[1fr_1.2fr] gap-8 items-center">
          <div>
            <p className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">The partnership</p>
            <h3 className="font-serif text-3xl md:text-4xl font-bold">Developed by OxfordAQA, with teaching and learning support from 8billionideas</h3>
            <p className="text-slate-300 leading-relaxed mt-4">
              OxfordAQA developed the International GCSE Global Skills Projects to respond to a worldwide shift in education, and works with schools to bring it to life in classrooms across the globe.
            </p>
            <p className="text-base text-teal-200 font-semibold mt-5">
              More than 400 schools worldwide work with 8billionideas, and more than 1 million students have taken its courses.
            </p>
          </div>
          <blockquote className="border-l-2 border-teal-400 pl-6 py-2">
            <p className="text-xl md:text-2xl leading-relaxed text-white">
              "This International GCSE is a milestone in education, bridging the gap between traditional academics and the critical skills needed for the future."
            </p>
            <footer className="mt-5 text-sm font-semibold text-slate-300">David J Harkin, CEO and Co-Founder, 8billionideas</footer>
          </blockquote>
        </div>
      </div>
    </section>
  );
};

export default GcseSection;
