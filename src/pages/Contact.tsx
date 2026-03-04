import { motion } from "motion/react";
import { MapPin, Phone, Mail, Send, Building2, Globe } from "lucide-react";

export default function Contact() {
  return (
    <div className="pt-32 pb-20">
      <section className="relative h-[400px] w-full overflow-hidden bg-primary flex items-center justify-center text-center px-6">
        <div className="absolute inset-0 opacity-30">
          <img 
            src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=2000" 
            alt="Office"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary"></div>
        <div className="relative z-10 max-w-3xl">
          <span className="inline-block px-4 py-1 rounded-full bg-accent/20 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/30 mb-6">Connect With Us</span>
          <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight mb-6">
            Optimize Your Mobility Infrastructure
          </h1>
          <p className="text-xl text-slate-300">
            Speak with our strategic consultants to transform your parking assets into high-performance mobility hubs.
          </p>
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-12 gap-16">
          {/* Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-7"
          >
            <div className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-2xl border border-slate-100">
              <div className="mb-10">
                <h2 className="text-3xl font-black text-primary mb-2">Inquiry Form</h2>
                <p className="text-slate-500">Fill out the details below and a senior partner will reach out within 24 hours.</p>
              </div>
              
              <form className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">Full Name</label>
                    <input 
                      type="text" 
                      placeholder="Alex Sterling" 
                      className="w-full h-14 bg-slate-50 border-none rounded-xl px-6 text-sm focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-xs font-black text-primary uppercase tracking-widest">Email Address</label>
                    <input 
                      type="email" 
                      placeholder="alex@firm.com" 
                      className="w-full h-14 bg-slate-50 border-none rounded-xl px-6 text-sm focus:ring-2 focus:ring-accent/20"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-primary uppercase tracking-widest">Organization Type</label>
                  <select className="w-full h-14 bg-slate-50 border-none rounded-xl px-6 text-sm focus:ring-2 focus:ring-accent/20 appearance-none">
                    <option>Select your organization type</option>
                    <option>Real Estate Developer</option>
                    <option>City Official / Municipality</option>
                    <option>Private Asset Owner</option>
                    <option>Investment Fund</option>
                  </select>
                </div>

                <div className="space-y-3">
                  <label className="text-xs font-black text-primary uppercase tracking-widest">Project Details</label>
                  <textarea 
                    placeholder="Describe your project scope, location, and key objectives..." 
                    rows={5}
                    className="w-full bg-slate-50 border-none rounded-xl p-6 text-sm focus:ring-2 focus:ring-accent/20"
                  ></textarea>
                </div>

                <button className="w-full h-16 bg-primary text-white text-lg font-black uppercase tracking-widest rounded-2xl shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3">
                  Submit Request
                  <Send size={20} />
                </button>
              </form>
            </div>
          </motion.div>

          {/* Info */}
          <div className="lg:col-span-5 flex flex-col gap-12">
            <div className="space-y-10">
              <div>
                <h3 className="flex items-center gap-3 text-lg font-black text-primary uppercase tracking-widest mb-6">
                  <MapPin className="text-accent" size={24} />
                  Headquarters
                </h3>
                <div className="space-y-2 text-slate-600 text-lg">
                  <p className="font-bold text-primary">New York Office</p>
                  <p>245 Park Avenue, 42nd Floor</p>
                  <p>New York, NY 10167</p>
                  <p className="font-black text-accent mt-4">+1 (212) 555-0198</p>
                </div>
              </div>

              <div>
                <h3 className="flex items-center gap-3 text-lg font-black text-primary uppercase tracking-widest mb-6">
                  <Globe className="text-accent" size={24} />
                  Regional Hubs
                </h3>
                <div className="grid grid-cols-2 gap-8">
                  <div className="text-slate-600">
                    <p className="font-bold text-primary">London</p>
                    <p className="text-sm">Canary Wharf, E14 5AB</p>
                  </div>
                  <div className="text-slate-600">
                    <p className="font-bold text-primary">Dubai</p>
                    <p className="text-sm">DIFC, Brookfield Place</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Minimal Map Placeholder */}
            <div className="flex-1 rounded-[2.5rem] bg-slate-100 overflow-hidden relative min-h-[300px] shadow-inner border border-slate-200">
              <div className="absolute inset-0 grayscale opacity-50">
                <img 
                  src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&q=80&w=1000" 
                  alt="Map"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute inset-0 bg-primary/10"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <div className="relative">
                  <div className="absolute -inset-4 bg-accent/30 rounded-full animate-ping"></div>
                  <div className="relative size-10 bg-primary rounded-full flex items-center justify-center text-accent shadow-2xl border-2 border-white">
                    <Building2 size={20} />
                  </div>
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl">
                <p className="text-[10px] font-black text-accent uppercase tracking-widest mb-1">Strategic HQ</p>
                <p className="text-xs font-bold text-primary">245 Park Avenue, Manhattan</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
