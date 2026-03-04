import { motion } from "motion/react";
import { Search, Mail, ArrowRight, Clock } from "lucide-react";

const posts = [
  {
    title: "The Future of Urban Mobility: Beyond the Personal Vehicle",
    category: "Urban Mobility",
    date: "May 12, 2024",
    readTime: "8 min read",
    image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&q=80&w=800",
    desc: "Exploring how autonomous vehicles, micro-mobility, and integrated transit systems are reshaping city centers and demand for parking assets."
  },
  {
    title: "Maximizing Lot Efficiency with Data-Driven Strategies",
    category: "Efficiency",
    date: "May 08, 2024",
    readTime: "6 min read",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?auto=format&fit=crop&q=80&w=800",
    desc: "How real-time data analytics can optimize occupancy rates and revenue for existing parking facilities without significant capital expenditure."
  },
  {
    title: "EV Infrastructure: The Role of Parking Facilities",
    category: "Smart Parking",
    date: "April 29, 2024",
    readTime: "10 min read",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800",
    desc: "The global transition to electric vehicles creates new revenue opportunities and operational challenges for parking owners."
  },
  {
    title: "Sustainable Curbside Management Trends",
    category: "Policy",
    date: "April 15, 2024",
    readTime: "7 min read",
    image: "https://images.unsplash.com/photo-1517733948473-98bb611e3892?auto=format&fit=crop&q=80&w=800",
    desc: "Balancing the needs of delivery zones, ride-share, transit, and public parking in increasingly dense urban environments."
  },
  {
    title: "Navigating Parking Management Contracts",
    category: "Strategy",
    date: "April 02, 2024",
    readTime: "5 min read",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&q=80&w=800",
    desc: "Key performance indicators and contractual clauses that ensure alignment between owners and operators."
  },
  {
    title: "Contactless Payments & The User Experience",
    category: "Technology",
    date: "March 20, 2024",
    readTime: "9 min read",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800",
    desc: "How the shift to frictionless digital payments is changing customer expectations and operational requirements."
  }
];

export default function Blog() {
  return (
    <div className="pt-32 pb-20">
      {/* Hero */}
      <section className="section-padding">
        <div className="max-w-7xl mx-auto">
          <div className="relative overflow-hidden rounded-[3rem] bg-primary px-8 py-24 text-center md:px-16 lg:py-32">
            <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200")', backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
            <div className="absolute inset-0 bg-gradient-to-b from-primary/60 to-primary"></div>
            <div className="relative z-10 mx-auto max-w-3xl">
              <h1 className="text-5xl font-black tracking-tight text-white md:text-7xl">
                News & Industry Insights
              </h1>
              <p className="mt-8 text-xl text-slate-300 md:text-2xl">
                Strategic perspectives on the evolving parking and urban mobility landscape.
              </p>
              <div className="mt-12 flex justify-center">
                <button className="flex items-center gap-3 rounded-2xl bg-white px-8 py-4 text-base font-black text-primary hover:bg-slate-100 transition-colors shadow-2xl">
                  <Mail size={20} />
                  Subscribe to Newsletter
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 mb-16">
        <div className="flex flex-wrap items-center justify-between gap-8 border-b border-slate-100 pb-10">
          <div className="flex flex-wrap gap-3">
            {["All Topics", "Urban Mobility", "Smart Parking", "Efficiency", "Policy"].map((topic, idx) => (
              <button 
                key={topic}
                className={`px-6 py-2.5 rounded-full text-sm font-bold uppercase tracking-widest transition-all ${
                  idx === 0 ? "bg-primary text-white" : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                }`}
              >
                {topic}
              </button>
            ))}
          </div>
          <div className="relative w-full md:w-auto">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search insights..." 
              className="w-full md:w-80 h-12 bg-slate-50 border-none rounded-xl pl-12 pr-6 text-sm focus:ring-2 focus:ring-accent/20"
            />
          </div>
        </div>
      </section>

      {/* Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {posts.map((post, idx) => (
            <motion.article
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl mb-6 shadow-lg">
                <img 
                  src={post.image} 
                  alt={post.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4 bg-primary/90 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-lg">
                  {post.category}
                </div>
              </div>
              <div className="flex items-center gap-4 text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                <span>{post.date}</span>
                <span className="size-1 rounded-full bg-slate-200"></span>
                <div className="flex items-center gap-1">
                  <Clock size={12} />
                  {post.readTime}
                </div>
              </div>
              <h3 className="text-2xl font-black text-primary leading-tight mb-4 group-hover:text-accent transition-colors">
                {post.title}
              </h3>
              <p className="text-slate-600 leading-relaxed mb-8 flex-1">
                {post.desc}
              </p>
              <button className="inline-flex items-center gap-2 text-sm font-black text-primary uppercase tracking-widest hover:text-accent transition-colors">
                Read More
                <ArrowRight size={16} />
              </button>
            </motion.article>
          ))}
        </div>

        {/* Pagination */}
        <div className="mt-24 flex justify-center gap-3">
          <button className="size-12 rounded-xl bg-primary text-white font-bold">1</button>
          <button className="size-12 rounded-xl bg-slate-50 text-slate-400 font-bold hover:bg-slate-100 transition-colors">2</button>
          <button className="size-12 rounded-xl bg-slate-50 text-slate-400 font-bold hover:bg-slate-100 transition-colors">3</button>
          <button className="size-12 rounded-xl bg-slate-50 text-slate-400 font-bold hover:bg-slate-100 transition-colors flex items-center justify-center">
            <ArrowRight size={20} />
          </button>
        </div>
      </section>
    </div>
  );
}
