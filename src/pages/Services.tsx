import { motion } from "motion/react";
import { TrendingUp, ShieldCheck, Building2, Search, CheckCircle2, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Strategic Consulting",
    icon: Search,
    desc: "Long-term planning, market analysis, and technology integration strategies to future-proof your mobility assets and maximize ROI.",
    features: ["Master Planning", "Market Entry Analysis", "Tech Stacks & Integration"]
  },
  {
    title: "Operational Audits",
    icon: ShieldCheck,
    desc: "Comprehensive evaluations focusing on financial performance, safety compliance, and identifying operational bottlenecks in real-time.",
    features: ["Revenue Leakage Audits", "Compliance Reviews", "Safety Risk Assessments"]
  },
  {
    title: "Management Solutions",
    icon: Building2,
    desc: "Hands-on support to streamline daily operations and implement best-in-class industry standards for improved customer satisfaction.",
    features: ["Operator Oversight", "Staff Training Programs", "RFP & Vendor Management"]
  }
];

export default function Services() {
  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[2.5rem] bg-primary p-12 lg:p-24">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&q=80&w=1200")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/80 to-transparent"></div>
            <div className="relative z-10 max-w-2xl">
              <h1 className="text-white text-5xl md:text-7xl font-black leading-tight mb-6">Our Consulting Services</h1>
              <p className="text-slate-300 text-xl leading-relaxed">
                Strategic guidance to optimize operations, enhance efficiency, and drive sustainable growth in the mobility sector.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service Grid */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col gap-4 max-w-3xl mb-16">
            <h2 className="text-primary text-4xl font-black leading-tight tracking-tight">
              Strategic Solutions for Parking & Mobility
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              We help municipalities, developers, and operators navigate the complexities of modern urban transportation through data-driven strategies and operational excellence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {services.map((service, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-8 rounded-3xl border border-slate-100 bg-white p-10 shadow-sm hover:shadow-2xl transition-all group"
              >
                <div className="bg-primary/5 p-5 rounded-2xl w-fit group-hover:bg-accent transition-colors">
                  <service.icon className="text-primary text-3xl group-hover:text-primary" size={32} />
                </div>
                <div className="flex flex-col gap-4">
                  <h3 className="text-primary text-2xl font-bold leading-tight">{service.title}</h3>
                  <p className="text-slate-600 text-base leading-relaxed">
                    {service.desc}
                  </p>
                </div>
                <ul className="flex flex-col gap-3 mt-auto pt-8 border-t border-slate-50">
                  {service.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3 text-sm font-bold text-primary uppercase tracking-wide">
                      <CheckCircle2 size={16} className="text-accent" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="bg-primary rounded-[2.5rem] p-12 lg:p-20 text-white flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl text-center lg:text-left">
              <h2 className="text-4xl font-black mb-6">Ready to Optimize Your Infrastructure?</h2>
              <p className="text-slate-300 text-lg">
                Our experts are ready to conduct a preliminary review of your current operations and provide actionable insights.
              </p>
            </div>
            <Link to="/contact" className="bg-accent text-primary px-10 py-5 rounded-2xl text-lg font-black hover:bg-white transition-all shadow-2xl flex items-center gap-3">
              Schedule a Consultation
              <ArrowRight size={20} />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
