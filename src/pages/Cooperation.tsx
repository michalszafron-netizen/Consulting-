import { motion } from "motion/react";
import { Search, Lightbulb, Settings, BarChart3, ArrowRight, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const phases = [
  {
    id: "01",
    title: "Initial Audit",
    icon: Search,
    desc: "A comprehensive deep dive into your current operations. We perform rigorous data analysis, financial reviews, and infrastructure assessments to identify leakage and opportunities.",
    points: ["Operational workflow analysis", "Technology stack evaluation"]
  },
  {
    id: "02",
    title: "Strategy Development",
    icon: Lightbulb,
    desc: "Crafting a bespoke roadmap focused on maximizing yield and enhancing the user experience. We align our strategy with your long-term organizational goals.",
    points: ["Revenue optimization modeling", "Mobility integration roadmap"]
  },
  {
    id: "03",
    title: "Implementation",
    icon: Settings,
    desc: "Executing the strategy with surgical precision. We coordinate vendors, integrate new technology platforms, and manage the transition with minimal operational disruption.",
    points: ["Project management oversight", "System configuration & testing"]
  },
  {
    id: "04",
    title: "Monitoring & Support",
    icon: BarChart3,
    desc: "Continuous performance tracking and periodic adjustments. We provide ongoing business intelligence to ensure long-term ROI and operational excellence.",
    points: ["Real-time performance metrics", "Quarterly strategic reviews"]
  }
];

export default function Cooperation() {
  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="relative h-[400px] w-full overflow-hidden bg-primary">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=2000" 
            alt="Parking Structure"
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/60 to-transparent"></div>
        <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-16 md:px-12 lg:px-24">
          <h2 className="text-5xl font-black tracking-tight text-white md:text-7xl">
            Our Strategic <br />Methodology
          </h2>
          <p className="mt-6 max-w-2xl text-lg text-slate-200">
            We partner with organizations to optimize parking assets and mobility solutions through a rigorous, data-driven four-stage process.
          </p>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding">
        <div className="max-w-5xl mx-auto">
          <div className="mb-20 text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-accent">Collaboration Model</span>
            <h3 className="mt-4 text-4xl font-black text-primary">Step-by-Step Implementation</h3>
          </div>

          <div className="relative space-y-24">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-slate-100 hidden md:block"></div>

            {phases.map((phase, idx) => (
              <motion.div
                key={phase.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center gap-12 ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
              >
                <div className="flex-1 w-full">
                  <div className={`p-10 rounded-[2rem] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all ${idx % 2 !== 0 ? 'md:text-right' : ''}`}>
                    <span className="text-xs font-black text-accent uppercase tracking-widest">Phase {phase.id}</span>
                    <h4 className="mt-2 text-2xl font-bold text-primary">{phase.title}</h4>
                    <p className="mt-4 text-slate-600 leading-relaxed text-lg">
                      {phase.desc}
                    </p>
                    <ul className={`mt-6 space-y-3 flex flex-col ${idx % 2 !== 0 ? 'md:items-end' : ''}`}>
                      {phase.points.map((point) => (
                        <li key={point} className="flex items-center gap-3 text-sm font-bold text-primary uppercase tracking-wide">
                          {idx % 2 === 0 && <div className="size-2 rounded-full bg-accent"></div>}
                          {point}
                          {idx % 2 !== 0 && <div className="size-2 rounded-full bg-accent"></div>}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Center Icon */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 size-14 rounded-full bg-primary text-accent flex items-center justify-center shadow-2xl z-10 border-4 border-white">
                  <phase.icon size={24} />
                </div>

                <div className="flex-1 hidden md:block"></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-4xl font-black text-primary">Ready to optimize your parking assets?</h3>
          <p className="mt-6 text-slate-600 text-lg">Our consultants are ready to help you navigate the future of mobility.</p>
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link to="/contact" className="w-full sm:w-auto rounded-2xl bg-primary px-10 py-5 text-lg font-black text-white shadow-2xl hover:scale-[1.02] transition-transform">
              Schedule a Consultation
            </Link>
            <button className="w-full sm:w-auto rounded-2xl border-2 border-slate-200 bg-white px-10 py-5 text-lg font-black text-primary hover:bg-slate-50 transition-all flex items-center justify-center gap-3">
              <FileText size={20} />
              Download Process PDF
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
