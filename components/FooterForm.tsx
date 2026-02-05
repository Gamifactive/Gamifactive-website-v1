
import React, { useState } from 'react';
import { motion } from 'framer-motion';

export const FooterForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="partnership-form" className="relative py-24 px-6">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-white to-blue-50 -z-10"></div>
      
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-blue-950 mb-4">Start your journey with us.</h2>
          <p className="text-lg text-slate-500">
            Whether you are a medical director, a student association, or a clinical expert.
          </p>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass border border-white rounded-[2.5rem] p-8 lg:p-12 shadow-2xl relative"
        >
          {submitted ? (
            <div className="py-20 text-center">
              <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-blue-950 mb-2">Message Sent!</h3>
              <p className="text-slate-500">Our medical partnership team will reach out within 48 hours.</p>
              <button 
                onClick={() => setSubmitted(false)}
                className="mt-8 text-blue-600 font-bold hover:underline"
              >
                Send another inquiry
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Full Name</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Dr. John Doe"
                    className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Medical Institution</label>
                  <input 
                    required
                    type="text" 
                    placeholder="e.g. LUMC, Amsterdam UMC"
                    className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Role</label>
                  <input 
                    required
                    type="text" 
                    placeholder="Specialist, Program Lead..."
                    className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700">Inquiry Type</label>
                  <select 
                    className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all appearance-none"
                  >
                    <option>I want a demo</option>
                    <option>I want to share data</option>
                    <option>General inquiry</option>
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Additional Context</label>
                <textarea 
                  rows={4}
                  placeholder="How can we help transform your medical training?"
                  className="w-full bg-white/50 border border-slate-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full bg-blue-900 text-white py-4 rounded-xl font-bold text-lg hover:bg-blue-800 transition-all shadow-xl shadow-blue-900/20 active:scale-[0.99]"
              >
                Send Inquiry
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
};
