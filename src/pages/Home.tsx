import { motion } from "motion/react";
import { ArrowRight, TrendingUp, Users, Building2, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  { label: "Average Revenue Increase", value: "25%", icon: TrendingUp, detail: "Achieved across 120+ unique assets" },
  { label: "Projects Completed", value: "500+", icon: Users, detail: "Municipal & private sector implementations" },
  { label: "Assets Under Management", value: "$2B+", icon: Building2, detail: "Strategic advisory for Tier-1 portfolios" },
];

export default function Home() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>
        
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 grid lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-white/90 text-[10px] font-bold uppercase tracking-widest border border-white/20 w-fit">
              <ShieldCheck size={14} className="text-accent" />
              Industry Leading Expertise
            </div>
            <h1 className="text-white text-5xl md:text-7xl font-black leading-[1.1] tracking-tight">
              Optimizing Your Parking Assets for <span className="text-accent">Maximum ROI</span>
            </h1>
            <p className="text-slate-300 text-lg md:text-xl font-normal leading-relaxed max-w-xl">
              Strategic consulting for the global parking and mobility industry. We deliver data-driven solutions that enhance operational efficiency and drive significant profitability.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link
                to="/contact"
                className="bg-accent text-primary hover:bg-white hover:text-primary transition-all px-8 py-4 rounded-xl text-base font-bold shadow-lg flex items-center gap-2"
              >
                Request a Consultation
                <ArrowRight size={20} />
              </Link>
              <Link
                to="/services"
                className="bg-white/10 border border-white/20 text-white hover:bg-white/20 transition-all px-8 py-4 rounded-xl text-base font-bold"
              >
                Our Solutions
              </Link>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="hidden lg:block relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-8 border-white/10 aspect-[4/3]">
              <img 
                src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=1200" 
                alt="Modern Parking Structure"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/60 to-transparent"></div>
            </div>
            
            {/* Floating Stat Badge */}
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl border border-slate-100 flex items-center gap-4"
            >
              <div className="size-12 rounded-full bg-accent/20 flex items-center justify-center text-accent">
                <TrendingUp size={24} />
              </div>
              <div>
                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">Revenue Growth</p>
                <p className="text-2xl font-black text-primary">+25.8%</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white py-24 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4 rounded-2xl p-8 border border-slate-100 hover:shadow-xl transition-all bg-slate-50/50"
              >
                <div className="size-12 rounded-xl bg-primary/5 flex items-center justify-center text-primary">
                  <stat.icon size={24} />
                </div>
                <div>
                  <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
                  <p className="text-4xl font-black text-primary">{stat.value}</p>
                </div>
                <p className="text-slate-500 text-sm">{stat.detail}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
            <div className="max-w-2xl">
              <h2 className="text-accent text-sm font-bold uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-8 h-[2px] bg-accent"></span> Our Strategic Approach
              </h2>
              <h3 className="text-primary text-4xl md:text-5xl font-black leading-tight tracking-tight">
                Tailored Mobility Solutions for the Modern City
              </h3>
            </div>
            <p className="text-slate-600 text-lg max-w-md pb-1">
              We help asset owners and operators navigate the evolving landscape of urban mobility with precision and foresight.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Revenue Optimization", desc: "Maximizing yield through proprietary dynamic pricing algorithms and comprehensive demand-side analysis.", icon: TrendingUp },
              { title: "Operational Audits", desc: "Comprehensive performance reviews designed to streamline overhead costs and elevate service standards.", icon: ShieldCheck },
              { title: "Technology Integration", desc: "Implementing next-gen smart parking sensors and scalable EV charging infrastructure for future-proof assets.", icon: Building2 },
            ].map((service, idx) => (
              <div key={idx} className="group p-8 rounded-2xl border border-slate-100 bg-white hover:bg-primary transition-all duration-300">
                <div className="size-14 rounded-xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-accent group-hover:text-primary transition-colors mb-6">
                  <service.icon size={28} />
                </div>
                <h4 className="text-xl font-bold text-primary group-hover:text-white mb-4">{service.title}</h4>
                <p className="text-slate-600 group-hover:text-slate-300 leading-relaxed mb-8">
                  {service.desc}
                </p>
                <Link to="/services" className="inline-flex items-center gap-2 text-primary font-bold group-hover:text-accent transition-colors">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="bg-primary rounded-[2rem] p-12 md:p-20 relative overflow-hidden text-center flex flex-col items-center">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/carbon-fibre.png")' }}></div>
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-white text-4xl md:text-5xl font-black mb-6">Ready to maximize your facility's potential?</h2>
              <p className="text-slate-300 text-lg mb-10">Our consultants are ready to provide a preliminary analysis of your parking portfolio. Discover untapped revenue streams today.</p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/contact" className="bg-accent text-primary px-10 py-4 rounded-xl text-lg font-extrabold hover:bg-white transition-all shadow-xl">
                  Book Free Consultation
                </Link>
                <Link to="/blog" className="bg-transparent border border-white/30 text-white px-10 py-4 rounded-xl text-lg font-extrabold hover:bg-white/10 transition-all">
                  View Case Studies
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
