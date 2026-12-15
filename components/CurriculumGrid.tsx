import React from 'react';

const skillTileColors = [
  'bg-teal-50 text-teal-900',
  'bg-blue-50 text-blue-900',
  'bg-amber-50 text-amber-900',
  'bg-rose-50 text-rose-900',
  'bg-emerald-50 text-emerald-900',
  'bg-sky-50 text-sky-900',
  'bg-orange-50 text-orange-900',
  'bg-indigo-50 text-indigo-900',
];

const CurriculumGrid: React.FC = () => {
  return (
    <section id="projects" className="py-20 px-6 bg-slate-50">
      <div className="max-w-7xl mx-auto">
        <header className="max-w-3xl mb-12">
          <p className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">The qualification</p>
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 font-bold mb-5">Two projects over two years</h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            Over two academic years, your child combines independent online learning with practical project work. Each year builds towards an assessed project, so they put their skills into practice as they go.
          </p>
        </header>

        <div className="grid lg:grid-cols-2 gap-6">
          <article className="bg-white p-7 md:p-9 border border-slate-200 rounded-2xl">
            <p className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">First year of the GCSE</p>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-2">Individual project</h3>
            <p className="font-semibold text-slate-600 mb-5">35 taught hours and 35 guided hours</p>
            <p className="text-slate-600 leading-relaxed mb-5">
              Across the year, your child builds up step by step: exploring global challenges and research skills, planning their project, trying a practice mini project, then writing up and presenting their final work.
            </p>
            <p className="font-semibold text-slate-800 mb-3">Then they choose a format that suits their interests and strengths:</p>
            <ul className="space-y-3 text-slate-600 leading-relaxed">
              <li><strong className="text-slate-800">Research and present:</strong> produce a 2,500-word research report and present their findings.</li>
              <li><strong className="text-slate-800">Create and present:</strong> develop an original artefact, supported by a 500-word report and a presentation.</li>
            </ul>
          </article>

          <article className="bg-white p-7 md:p-9 border border-slate-200 rounded-2xl">
            <p className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">Second year of the GCSE</p>
            <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-2">Group project</h3>
            <p className="font-semibold text-slate-600 mb-5">25 taught hours and 25 guided hours</p>
            <p className="text-slate-600 leading-relaxed">
              Your child works with other MVA students to develop a sustainability action plan. They contribute ideas, work towards shared goals and put their teamwork and problem-solving skills into practice. Assessment focuses on your child's individual contribution to the group.
            </p>
          </article>
        </div>

        <section className="mt-12 border-t border-slate-200 pt-10">
          <div className="grid lg:grid-cols-[1fr_2fr] gap-8 items-start">
            <div>
              <h3 className="font-serif text-3xl font-bold text-slate-900">Eight skills they'll take beyond the classroom</h3>
            </div>
            <div>
              <p className="text-slate-600 leading-relaxed mb-5">Throughout the programme, your child develops and is assessed on eight transferable skills:</p>
              <ul className="grid sm:grid-cols-2 md:grid-cols-4 gap-3 text-sm font-semibold text-slate-800">
                {['Communication', 'Self-awareness', 'Time management', 'Decision-making', 'Project planning', 'Analysis', 'Research', 'Professional presentation'].map((skill, index) => (
                  <li key={skill} className={`min-h-16 rounded-lg px-3 py-3 flex items-center justify-center text-center ${skillTileColors[index]}`}>{skill}</li>
                ))}
              </ul>
              <p className="text-slate-600 leading-relaxed mt-5">
                Students on Pathway 2 start practising these skills in the GCSE Foundation Course, so they begin the GCSE in Year 9 already familiar with them.
              </p>
            </div>
          </div>
        </section>

        <section id="assessment" className="mt-12 border-t border-slate-200 pt-10">
          <header className="max-w-3xl mb-8">
            <p className="inline-block px-3 py-1 bg-violet-100 text-violet-700 rounded-lg text-sm font-bold mb-4 uppercase tracking-wider">Assessment</p>
            <h3 className="font-serif text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Assessment that recognises progress, not just the final result
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed">
              Your child doesn't have to wait until the end of the qualification to see how they're doing. Assessment is built into the learning, with chances to get feedback, improve their work and build confidence along the way.
            </p>
          </header>

          <ul className="grid md:grid-cols-3 gap-6 mb-8">
            <li className="border-t-2 border-teal-600 pt-4">
              <h4 className="font-bold text-slate-900 mb-2">Feedback from the start</h4>
              <p className="text-slate-600 leading-relaxed">Students start earning marks from as early as lesson 10.</p>
            </li>
            <li className="border-t-2 border-blue-700 pt-4">
              <h4 className="font-bold text-slate-900 mb-2">Chances to improve</h4>
              <p className="text-slate-600 leading-relaxed">Before submitting their final work, students can review feedback and make revisions.</p>
            </li>
            <li className="border-t-2 border-amber-500 pt-4">
              <h4 className="font-bold text-slate-900 mb-2">Consistent standards</h4>
              <p className="text-slate-600 leading-relaxed">8billionideas assesses student work against the GCSE standard, and OxfordAQA moderates a sample of each school's marked work.</p>
            </li>
          </ul>

          <p className="text-slate-600 leading-relaxed mb-3">
            Results depend on when your child's work is submitted. Work submitted in April receives results in August; work submitted in November receives results the following January. The qualification is graded 9 to 1, like UK GCSEs.
          </p>
        </section>
      </div>
    </section>
  );
};

export default CurriculumGrid;