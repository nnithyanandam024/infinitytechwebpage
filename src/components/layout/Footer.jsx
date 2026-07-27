import { Link } from 'react-router-dom';
import { Infinity as InfinityIcon, Twitter, Linkedin, Github, Mail, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-400 border-t border-slate-800">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
        
        {/* Brand Column */}
        <div className="lg:col-span-2 space-y-6">
          <Link to="/" className="flex items-center space-x-2 text-white hover:opacity-90 transition-opacity">
            <InfinityIcon className="w-8 h-8 text-primary" strokeWidth={2.5} />
            <span className="font-sans font-extrabold text-xl tracking-tight">
              Infinity Technologies
            </span>
          </Link>
          <p className="text-slate-400 font-sans max-w-sm text-sm leading-relaxed">
            We build state-of-the-art software solutions that empower forward-thinking businesses. Let's engineer the future of your digital experiences.
          </p>
          <div className="space-y-2 text-sm font-sans">
            <div className="flex items-center space-x-2">
              <Mail className="w-4 h-4 text-primary flex-shrink-0" />
              <a href="mailto:infinitytech.admin@gmail.com" className="hover:text-white transition-colors break-all">
                infinitytech.admin@gmail.com
              </a>
            </div>
            <div className="flex items-center space-x-2">
              <Phone className="w-4 h-4 text-primary" />
              <a href="tel:+919361872943" className="hover:text-white transition-colors">
                +91 93618 72943
              </a>
            </div>
          </div>
          <div className="flex items-center space-x-4 pt-2">
            <a href="https://x.com/infinitytech26" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="X (Twitter)">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* Navigation Link Columns */}
        <div>
          <h4 className="font-sans font-bold text-white text-sm tracking-wider uppercase mb-6">Services</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/services" className="hover:text-white transition-colors">Web Development</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Mobile Development</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Cloud Architecture</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">UI/UX Design</Link></li>
            <li><Link to="/services" className="hover:text-white transition-colors">Support & Operations</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-sans font-bold text-white text-sm tracking-wider uppercase mb-6">Company</h4>
          <ul className="space-y-4 text-sm">
            <li><Link to="/about" className="hover:text-white transition-colors">About Us</Link></li>
            <li><Link to="/work" className="hover:text-white transition-colors">Our Portfolio</Link></li>
            <li><Link to="/blog" className="hover:text-white transition-colors">Latest News</Link></li>
            <li><Link to="/about" className="hover:text-white transition-colors">Careers</Link></li>
            <li><Link to="/contact" className="hover:text-white transition-colors">Contact</Link></li>
          </ul>
        </div>

      </div>

      {/* Bottom Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs font-sans text-slate-500 space-y-4 md:space-y-0">
        <div>
          &copy; {currentYear} Infinity Technologies LLC. All rights reserved.
        </div>
        <div className="flex space-x-6">
          <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link to="/cookies" className="hover:text-white transition-colors">Cookie Settings</Link>
        </div>
      </div>
    </footer>
  );
}
