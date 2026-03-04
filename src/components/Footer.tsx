import { Link } from "react-router-dom";
import { Car, Mail, Phone, MapPin, Linkedin, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-primary text-slate-300 pt-20 pb-10 px-6 md:px-12 lg:px-24 border-t border-white/10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="flex flex-col gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="bg-accent p-2 rounded-lg">
              <Car className="text-primary w-6 h-6" />
            </div>
            <span className="text-xl font-black tracking-tighter text-white">
              Park<span className="text-accent">Consult</span>
            </span>
          </Link>
          <p className="text-sm leading-relaxed opacity-80">
            Leading the future of urban mobility through strategic innovation and data-driven management since 2008.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary transition-all">
              <Linkedin size={18} />
            </a>
            <a href="#" className="p-2 bg-white/5 rounded-full hover:bg-accent hover:text-primary transition-all">
              <Twitter size={18} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Solutions</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li><Link to="/services" className="hover:text-accent transition-colors">Commercial Parking</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Municipal Projects</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">EV Infrastructure</Link></li>
            <li><Link to="/services" className="hover:text-accent transition-colors">Tech Integration</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Company</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li><Link to="/about" className="hover:text-accent transition-colors">Our Team</Link></li>
            <li><Link to="/blog" className="hover:text-accent transition-colors">Insights</Link></li>
            <li><Link to="/cooperation" className="hover:text-accent transition-colors">How We Work</Link></li>
            <li><Link to="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold uppercase tracking-widest text-xs mb-8">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-sm">
            <li className="flex items-center gap-3">
              <MapPin size={16} className="text-accent" />
              <span>245 Park Avenue, New York, NY</span>
            </li>
            <li className="flex items-center gap-3">
              <Phone size={16} className="text-accent" />
              <span>+1 (212) 555-0198</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={16} className="text-accent" />
              <span>info@parkconsult.com</span>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] font-bold uppercase tracking-widest opacity-50">
        <p>© 2024 ParkConsult Strategic Partners LLC.</p>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white">Privacy Policy</a>
          <a href="#" className="hover:text-white">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
}
