import React from 'react';
import { Check, Clock, ArrowRight } from 'lucide-react';

// ─── Pathway data ─────────────────────────────────────────────────────────────
const pathways = [
  {
    emoji: '🌱',
    badge: 'Flexible',
    badgeClass: 'bg-emerald-100 text-emerald-700',
    title: 'Option 1: 8billionideas Online Academy Only',
    subtitle: 'Ongoing Skills Development',
    description:
      'Access to the 8billionideas Online Academy courses from 1st June 2026.',
    weeklyCommitment: 'Commitment of ~1–2 hrs / week',
    weeklyCommitmentClass: 'bg-emerald-50 text-emerald-700',
    price: '£295',
    priceUsd: '≈ $375',
    priceUsdClass: 'text-slate-400',
    priceNote: 'per student / per year',
    originalPrice: null,
    priceClass: 'text-emerald-600',
    priceNoteClass: 'text-slate-500',
    priceDividerClass: 'border-slate-100',
    features: [
      'Access to the 8billionideas Online Academy',
      '6 pillars of learning per year (Entrepreneurship, Careers, Wellbeing, Leadership, Health & Performance, Financial Literacy)',
      'Structured content and activities',
      'Access to 8billionideas Mentors',
      'Development of confidence, creativity, and future-ready skills',
    ],
    bestFor: 'Best for students who want to build skills without committing to the International GCSE pathway',
    ctaLabel: 'Enrol in 8billionideasOnline Academy',
    ctaLink: 'https://8billionideas.typeform.com/to/l8AmmTBr',
    ctaClass: 'bg-emerald-600 text-white hover:bg-emerald-700',
    cardClass: 'bg-white text-slate-900',
    glowClass: '',
    featureIconClass: 'bg-green-100 text-green-600',
    featureTextClass: 'text-slate-700',
    bestForClass: 'bg-emerald-50 border-emerald-100 text-emerald-800',
    bestForIconColor: 'text-emerald-500',
    subtitleClass: 'text-slate-500',
    descClass: 'text-slate-600',
  },
  {
    emoji: '🎯',
    badge: 'Focused',
    badgeClass: 'bg-violet-100 text-violet-700',
    title: 'Option 2: International GCSE-Focused Pathway',
    subtitle: 'Access to the full International GCSE qualification from September 2026.',
    description: 'A more focused route into the qualification.',
    weeklyCommitment: 'Commitment of ~2-3 hrs / week',
    weeklyCommitmentClass: 'bg-violet-50 text-violet-700',
    price: '£395',
    priceUsd: '≈ $505',
    priceUsdClass: 'text-slate-400',
    priceNote: 'per student / per year',
    originalPrice: null,
    priceClass: 'text-violet-600',
    priceNoteClass: 'text-slate-500',
    priceDividerClass: 'border-slate-100',
    features: [
      'From September: Full enrolment into the International GCSE Global Skills Projects',
      'Access to 70+ International GCSE modules, Reflection Journal, and project work',
      'Opportunity to complete and gain the accredited qualification',
      'Access to 8billionideas Mentors',
    ],
    bestFor: 'Best for students who want to focus primarily on achieving the  International GCSE',
    learnMoreLink: 'https://www.oxfordaqa.com/news/announcing-a-new-global-partnership-with-8billionideas-to-deliver-international-gcse-global-skills-projects/',
    learnMoreLabel: 'Find out more on the OxfordAQA website',
    ctaLabel: 'Enrol in the International GCSE Pathway',
    ctaLink: 'https://8billionideas.typeform.com/to/l8AmmTBr',
    ctaClass: 'bg-violet-600 text-white hover:bg-violet-700',
    cardClass: 'bg-white text-slate-900',
    glowClass: '',
    featureIconClass: 'bg-violet-100 text-violet-600',
    featureTextClass: 'text-slate-700',
    bestForClass: 'bg-violet-50 border-violet-100 text-violet-800',
    bestForIconColor: 'text-violet-500',
    subtitleClass: 'text-slate-500',
    descClass: 'text-slate-600',
  },
  {
    emoji: '🚀',
    badge: 'Recommended',
    badgeClass: 'bg-indigo-600 text-white',
    title: 'Option 3: Full Experience',
    subtitle: 'Online Academy + International GCSE Pathway',
    description:
      'Access to 8billionideas Online Academy courses from 1st June 2026, plus the International GCSE from September 2026.',
    weeklyCommitment: 'Commitment of ~3-4 hrs / week',
    weeklyCommitmentClass: 'bg-white/15 text-blue-100',
    price: '£495',
    priceUsd: '≈ $630',
    priceUsdClass: 'text-blue-300',
    priceNote: 'per student / per year',
    originalPrice: '£1,000 / year',
    priceClass: 'text-white',
    priceNoteClass: 'text-blue-200',
    priceDividerClass: 'border-white/15',
    features: [
      'Access to the 8billionideas Online Academy',
      '6 pillars of learning per year (Entrepreneurship, Careers, Wellbeing, Leadership, Health & Performance, Financial Literacy)',
      'Automatic enrolment into the International GCSE Global Skills Projects',
      'Access to the International GCSE learning portal (70+ modules)',
      'Reflection Journal and full activity materials',
      'Structured pathway from learning to final project and certification',
    ],
    bestFor: 'Best for students who want both continuous development and a formal qualification',
    ctaLabel: 'Enrol in Full Experience',
    ctaLink: 'https://8billionideas.typeform.com/to/l8AmmTBr',
    ctaClass: 'bg-white text-[#0d2f69] hover:bg-blue-50',
    cardClass: 'bg-[#0d2f69] text-white',
    glowClass: 'bg-blue-500/20',
    featureIconClass: 'bg-white/20 text-white',
    featureTextClass: 'text-blue-50',
    bestForClass: 'bg-white/10 border-white/15 text-blue-100',
    bestForIconColor: 'text-yellow-400',
    subtitleClass: 'text-blue-200',
    descClass: 'text-blue-100',
  },
];

// ─── Component ────────────────────────────────────────────────────────────────
const PathwayOptions: React.FC = () => {
  return (
    <section id="pathways" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-serif text-4xl md:text-5xl text-slate-900 font-bold mb-4">
            Choose the right pathway for your child
          </h2>
          <p className="text-slate-600 text-lg max-w-3xl mx-auto leading-relaxed">
            We offer flexible options to support every student, whether they're looking for a full,
            immersive experience or a more focused pathway into the International GCSE Global Skills Projects.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {pathways.map((p, idx) => (
            <div
              key={idx}
              className={`relative rounded-[2rem] p-8 flex flex-col shadow-sm border border-slate-100 overflow-hidden transition-transform duration-300 hover:-translate-y-1 hover:shadow-xl ${p.cardClass}`}
            >
              {/* Decorative glow for dark card */}
              {p.glowClass && (
                <div
                  className={`absolute top-0 right-0 w-56 h-56 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 ${p.glowClass}`}
                />
              )}

              {/* Emoji + badge */}
              <div className="flex items-center justify-between mb-5 relative z-10">
                <span className="text-4xl leading-none">{p.emoji}</span>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${p.badgeClass}`}>
                  {p.badge}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-serif text-xl font-bold mb-1 relative z-10">{p.title}</h3>
              <p className={`text-sm font-semibold mb-3 relative z-10 ${p.subtitleClass}`}>
                {p.subtitle}
              </p>

              {/* Description */}
              <p className={`text-sm leading-relaxed mb-3 relative z-10 ${p.descClass}`}>
                {p.description}
              </p>

              {/* Weekly commitment pill */}
              <div className="mb-4 relative z-10">
                <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full ${p.weeklyCommitmentClass}`}>
                  <Clock size={12} />
                  {p.weeklyCommitment}
                </span>
              </div>

              {/* Price */}
              <div className={`border-t pb-5 pt-4 mb-2 relative z-10 ${p.priceDividerClass}`}>
                <div className="flex items-baseline gap-2 flex-wrap">
                  <span className={`font-serif text-3xl font-bold tracking-tight ${p.priceClass}`}>
                    {p.price}
                  </span>
                  <span className={`text-sm font-semibold ${p.priceUsdClass}`}>{p.priceUsd}</span>
                  <span className={`text-xs font-medium ${p.priceNoteClass}`}>{p.priceNote}</span>
                </div>
                {p.originalPrice && (
                  <p className="mt-2 text-[17px] font-semibold text-red-400 line-through">
                    Normally costs {p.originalPrice}
                  </p>
                )}
              </div>

              {/* Feature list */}
              <ul className="space-y-3 mb-6 flex-1 relative z-10">
                {p.features.map((feat, fi) => (
                  <li key={fi} className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${p.featureIconClass}`}
                    >
                      <Check size={11} strokeWidth={4} />
                    </div>
                    <span className={`text-sm leading-snug ${p.featureTextClass}`}>{feat}</span>
                  </li>
                ))}
              </ul>

              {/* Best-for callout */}
              <div
                className={`rounded-xl px-4 py-3 border text-xs font-medium leading-snug relative z-10 ${p.bestForClass}`}
              >
                <span className={`mr-1 ${p.bestForIconColor}`}>👉</span>
                {p.bestFor}
              </div>

              {/* OxfordAQA learn more link (Option 3 only) */}
              {p.learnMoreLink && (
                <a
                  href={p.learnMoreLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 relative z-10 inline-flex items-center gap-1 text-xs font-semibold text-violet-600 hover:text-violet-800 underline underline-offset-2 transition-colors"
                >
                  {p.learnMoreLabel}
                  <span aria-hidden>↗</span>
                </a>
              )}

              {/* CTA button */}
              <a
                href={p.ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-5 relative z-10 block w-full text-center rounded-full py-3 px-6 text-sm font-bold tracking-wide transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg ${p.ctaClass}`}
              >
                {p.ctaLabel}
              </a>
            </div>
          ))}
        </div>

        <div className="mt-10 rounded-[2.5rem] bg-gradient-to-r from-emerald-600 to-teal-600 p-8 md:p-10 shadow-xl text-white">
          <div className="relative overflow-hidden rounded-[2.5rem]">
            <div className="absolute top-0 right-0 w-72 h-72 rounded-full bg-white/5 blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 rounded-full bg-emerald-400/10 blur-2xl translate-y-1/2 -translate-x-1/4" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
              <div className="shrink-0 text-center">
                <div className="w-28 h-28 rounded-3xl border border-white/20 bg-white/15 backdrop-blur-sm flex flex-col items-center justify-center">
                  <span className="text-4xl font-serif font-bold leading-none">25%</span>
                  <span className="text-sm font-bold uppercase tracking-wide opacity-90">OFF</span>
                </div>
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-3 py-1 text-xs font-bold uppercase tracking-wider mb-3">
                  👨‍👩‍👧‍👦 Family Offer
                </div>
                <h3 className="text-2xl md:text-3xl font-serif font-bold mb-3">Siblings Discount</h3>
                <p className="max-w-xl text-emerald-100 leading-relaxed mb-4">
                  Signing up 2 or more children? Use code <strong className="text-white">SIB25</strong> to save <strong className="text-white">25% off</strong> for each sibling. Make powerful learning more affordable for your whole family.
                </p>
                <div className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white/90">
                  <span className="font-bold">Code:</span> SIB25
                </div>
              </div>
              <div className="shrink-0">
                <a
                  href="https://8billionideas.typeform.com/to/l8AmmTBr"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-emerald-700 font-bold hover:bg-emerald-50 hover:-translate-y-0.5 hover:shadow-lg transition-all active:scale-95 group"
                >
                  Use SIB25
                  <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default PathwayOptions;
