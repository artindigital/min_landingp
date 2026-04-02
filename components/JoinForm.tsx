import React from 'react';
import { CheckCircle, Mail, Sparkles, ArrowRight, Clock } from 'lucide-react';

const JoinForm: React.FC = () => {
  return (
    <section id="register" className="py-24 px-6 bg-slate-50">
      <div className="max-w-6xl mx-auto">
        
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-50 text-indigo-600 rounded-lg text-xs font-bold uppercase tracking-wider mb-4 border border-indigo-100">
             <Sparkles size={12} /> Ready to unlock your child's potential?
          </div>
          <h2 className="font-serif text-5xl md:text-6xl text-slate-900 font-bold mb-4">Register now</h2>
          <p className="text-slate-600 text-lg">
             Click the button below to give your child access to the 8billionideas programmes.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-start">
          
          {/* Left Column: CTA Area (Span 2) */}
          <div className="lg:col-span-2 bg-white p-10 md:p-16 rounded-3xl shadow-sm border border-slate-200 flex flex-col items-center justify-center text-center h-full">
            <h3 className="font-serif text-3xl font-bold text-slate-900 mb-6">Start their journey today</h3>
            <p className="text-slate-600 text-lg mb-10 max-w-lg leading-relaxed">
                Join a community of forward-thinking parents. Secure their place now to give them immediate access to the curriculum and mentorship.
            </p>
            
            <a
                href="https://8billionideas.typeform.com/to/l8AmmTBr"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full max-w-md py-5 bg-[#0d2f69] text-white font-bold text-xl rounded-xl hover:bg-[#0a2453] shadow-lg hover:shadow-blue-900/20 hover:-translate-y-0.5 transition-all flex items-center justify-center gap-3 group"
            >
                Get Started Now
                <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </a>
            
            <div className="mt-8 flex items-start gap-3 text-left bg-blue-50 p-4 rounded-xl max-w-lg">
                <Clock className="text-blue-600 shrink-0 mt-0.5" size={18} />
                <p className="text-sm text-slate-600">
                    <strong>Please note:</strong> After filling out the form and processing the payment, you will receive access details for your child's year group programmes (Entrepreneurship and Careers) within 24-48 hours.
                </p>
            </div>

            <p className="mt-4 text-xs text-slate-400">
                By registering, you agree to our Terms of Service and Privacy Policy. <br/>
                You will be redirected to our secure registration portal.
            </p>
          </div>

          {/* Right Column: Info (Span 1) */}
          <div className="space-y-6">
             
             {/* Help Card */}
             <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
                <h3 className="font-bold text-slate-900 text-lg mb-4">Need Help?</h3>
                <div className="flex items-start gap-4 p-4 bg-blue-50 rounded-2xl">
                    <div className="bg-blue-100 p-2 rounded-lg text-blue-600">
                        <Mail size={20} />
                    </div>
                    <div>
                        <div className="text-xs font-bold text-slate-500 uppercase">Email us</div>
                        <a href="mailto:hello@8billionideas.com" className="text-slate-900 font-bold hover:text-blue-600 break-all">hello@8billionideas.com</a>
                    </div>
                </div>
             </div>

             {/* Features Card */}
             <div className="bg-[#0d2f69] p-8 rounded-3xl shadow-xl text-white">
                <h3 className="font-bold text-xl mb-6">What is Included</h3>
                <ul className="space-y-4">
                  {[
                    "6 skill-building programmes per year",
                    "Weekly mentor check-ins",
                    "Practical projects & challenges",
                    "Certificates of completion",
                    "Lifetime access to materials"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3">
                        <CheckCircle size={18} className="text-blue-300 shrink-0" />
                        <span className="text-sm font-medium">{item}</span>
                    </li>
                  ))}
                </ul>
             </div>

             {/* Testimonial */}
             <div className="bg-amber-100 p-8 rounded-3xl border border-amber-200">
                <p className="text-amber-900 italic font-medium mb-4 leading-relaxed">
                    "My daughter has grown so much in confidence since starting the programme. She actually looks forward to learning!"
                </p>
                <p className="font-bold text-amber-900 text-sm">— Sarah M., Parent</p>
             </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default JoinForm;