import React from 'react';
import { Check, ArrowRight, Sparkles } from 'lucide-react';

const Pricing: React.FC = () => {
  return (
    <section id="pricing" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">

        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-4">
            <Sparkles size={12} /> Simple Pricing
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-slate-900 font-bold mb-6">Invest in their future</h2>
          <p className="text-slate-600 text-xl max-w-2xl mx-auto">
            One simple price for a full year of transformative learning experiences.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">

          {/* Standard Plan */}
          <div className="bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col">
            <div className="mb-2 text-sm font-bold text-slate-500 uppercase tracking-wide">Full Price</div>
            <div className="flex items-baseline gap-2 mb-8">
              <span className="text-5xl font-serif font-bold text-slate-900">£1,000</span>
              <span className="text-slate-500 font-medium">/year</span>
            </div>

            <p className="text-slate-600 mb-8 leading-relaxed">
              Complete access to all six programmes for one academic year.
            </p>

            <ul className="space-y-4 mb-4 flex-1">
              {[
                "6 complete skill-building programmes",
                "Weekly mentor check-ins",
                "Practical projects & challenges",
                "BigBlueButton online sessions"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3 text-slate-700">
                  <div className="mt-1 w-5 h-5 rounded-full bg-green-100 text-green-600 flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={4} />
                  </div>
                  <span className="font-medium text-sm">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Minerva Student Plan */}
          <div className="bg-[#0d2f69] p-10 rounded-[2.5rem] shadow-2xl shadow-blue-900/20 flex flex-col relative overflow-hidden text-white">
            <div className="absolute top-0 right-0 bg-blue-500/20 w-64 h-64 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>

            <div className="flex justify-between items-start mb-2">
              <div className="text-sm font-bold text-blue-100 uppercase tracking-wide">Special Offer for MVA Students</div>
              <div className="px-3 py-1 bg-white/10 rounded-full text-xs font-bold flex items-center gap-1 border border-white/20">
                <span className="font-serif">MVA Students</span>
              </div>
            </div>

            <div className="flex flex-col gap-1 mb-2">
              <div className="text-xs font-semibold text-blue-300 uppercase tracking-wider mb-1">Starting from</div>
              <div className="flex items-baseline gap-2 flex-wrap">
                <span className="text-4xl md:text-5xl font-serif font-bold">£295</span>
                <span className="text-2xl font-serif font-semibold text-blue-300">≈ $375</span>
                <span className="text-blue-200 font-medium">/year</span>
              </div>
            </div>

            <div className="mb-6 flex flex-wrap gap-2">
              <span className="inline-block bg-rose-500 text-white text-xs font-bold px-2 py-1 rounded">70% OFF</span>
              <span className="inline-block bg-blue-500/30 border border-blue-400/30 text-white text-xs font-bold px-2 py-1 rounded">Phased payment plan available</span>
            </div>

            <div className="text-blue-100 mb-6 leading-relaxed text-sm bg-white/10 p-4 rounded-xl border border-white/10">
              <span className="text-yellow-400 font-bold block mb-1">🎁 Early Bird Offer</span>
              Join this academic year and get Foundation Term 3 for free! Your price covers the full next year plus this extra term. A phased payment plan is available to spread the cost over three installments.
            </div>

            <p className="text-blue-200 mb-8 leading-relaxed text-sm"></p>

            <ul className="space-y-4 mb-10 flex-1 relative z-10">
              {[
                "8 complete skill-building programmes",
                "Automatic enrolment into the International GCSE Global Skills Projects",
                "Access to the dedicated GCSE learning portal",
                "Reflection Journal to support deeper thinking",
                "Dedicated mentor support from the 8billionideas team",
                "Practical projects & challenges",
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-3">
                  <div className="mt-1 w-5 h-5 rounded-full bg-white/20 text-white flex items-center justify-center shrink-0">
                    <Check size={12} strokeWidth={4} />
                  </div>
                  <span className="font-medium text-sm text-blue-50">{item}</span>
                </li>
              ))}
            </ul>

            <a
              href="https://8billionideas.typeform.com/to/l8AmmTBr"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-4 bg-white text-[#0d2f69] font-bold rounded-full hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 group relative z-10"
            >
              Get Started Now
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Pricing;