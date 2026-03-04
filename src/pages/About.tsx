import { motion } from "motion/react";
import { Linkedin, Mail, Award, CheckCircle2 } from "lucide-react";

export default function About() {
  return (
    <div className="pt-32 pb-20">
      <section className="section-padding">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex flex-col gap-8"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20 w-fit">
              Our Purpose
            </div>
            <h1 className="text-primary text-4xl md:text-6xl font-black leading-tight tracking-tight">
              Bridging the Gap Between <span className="text-accent">Infrastructure</span> and Innovation.
            </h1>
            <p className="text-slate-600 text-lg leading-relaxed">
              ParkConsult was founded on the principle that urban space is our most valuable asset. Our mission is to provide world-class strategic consulting that transforms traditional parking infrastructure into future-ready mobility hubs.
            </p>
            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col border-l-4 border-accent pl-4 py-2">
                <span className="text-3xl font-bold text-primary">25+</span>
                <span className="text-sm text-slate-500">Years Experience</span>
              </div>
              <div className="flex flex-col border-l-4 border-accent pl-4 py-2">
                <span className="text-3xl font-bold text-primary">500+</span>
                <span className="text-sm text-slate-500">Projects Delivered</span>
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl overflow-hidden shadow-2xl aspect-square"
          >
            <img 
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000" 
              alt="Corporate Office"
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        </div>
      </section>

      {/* Principal Bio */}
      <section className="section-padding bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="bg-white rounded-[2.5rem] p-8 lg:p-16 shadow-sm border border-slate-100 flex flex-col lg:flex-row gap-16 items-start">
            <div className="w-full lg:w-1/3 flex flex-col items-center text-center">
              <div className="size-64 rounded-3xl bg-slate-100 overflow-hidden mb-8 border-4 border-accent/20 shadow-xl">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600" 
                  alt="Robert Sterling"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <h3 className="text-2xl font-bold text-primary">Robert J. Sterling</h3>
              <p className="text-accent font-bold mb-6">Principal Consultant & Founder</p>
              <div className="flex gap-4">
                <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-primary transition-colors">
                  <Linkedin size={20} />
                </a>
                <a href="#" className="p-3 bg-slate-50 rounded-full text-slate-400 hover:text-primary transition-colors">
                  <Mail size={20} />
                </a>
              </div>
            </div>
            
            <div className="w-full lg:w-2/3">
              <h2 className="text-3xl font-bold text-primary mb-8 flex items-center gap-4">
                <span className="w-12 h-1 bg-accent"></span>
                Meet the Principal
              </h2>
              <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
                <p>
                  With over two decades of experience in municipal planning and private sector parking operations, Robert Sterling has been at the forefront of the mobility revolution. Before founding ParkConsult, Robert served as the Director of Urban Mobility for three major metropolitan areas, overseeing budgets exceeding $200M.
                </p>
                <p>
                  His expertise lies in the intersection of data analytics, IoT technology, and sustainable urban design. Robert is a frequent keynote speaker at international transport summits and a published author on the future of curb management.
                </p>
                <blockquote className="border-l-4 border-accent pl-8 py-4 my-10 italic text-primary text-xl font-medium bg-slate-50 rounded-r-xl">
                  "Parking isn't just about stationary vehicles; it's about the fluid movement of people and the economic vitality of our communities."
                </blockquote>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
                  {[
                    "Certified Mobility Professional",
                    "LEED Accredited Associate",
                    "Urban Land Institute Member",
                    "MBA, Strategic Infrastructure"
                  ].map((cert) => (
                    <div key={cert} className="flex items-center gap-3">
                      <Award size={20} className="text-accent" />
                      <span className="text-sm font-bold text-primary uppercase tracking-wide">{cert}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-black text-primary mb-4">Our Core Values</h2>
            <p className="text-slate-500 max-w-2xl mx-auto text-lg">The principles that guide our strategy and every recommendation we provide to our clients.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: "Data-Driven Integrity", desc: "We don't guess. Our recommendations are rooted in rigorous empirical analysis and real-world mobility metrics." },
              { title: "Sustainable Future", desc: "We prioritize solutions that reduce carbon footprints and promote multi-modal transit options for greener cities." },
              { title: "Transparent Partnership", desc: "We work as an extension of your team, providing honest insights and building long-term strategic relationships." }
            ].map((value, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-slate-50 border border-slate-100 hover:shadow-xl transition-all">
                <div className="w-12 h-12 bg-primary rounded-xl flex items-center justify-center text-accent mb-8">
                  <CheckCircle2 size={24} />
                </div>
                <h4 className="text-xl font-bold text-primary mb-4">{value.title}</h4>
                <p className="text-slate-600 leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
