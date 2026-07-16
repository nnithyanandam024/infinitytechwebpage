import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Infinity as InfinityIcon, Twitter, Linkedin, Github, Dribbble, Send, Check } from 'lucide-react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-slate-400 border-t border-slate-800">
      {/* Top Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
        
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
          <div className="flex items-center space-x-4">
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="Twitter">
              <Twitter className="w-5 h-5" />
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="LinkedIn">
              <Linkedin className="w-5 h-5" />
            </a>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="GitHub">
              <Github className="w-5 h-5" />
            </a>
            <a href="https://dribbble.com" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors text-slate-400" aria-label="Dribbble">
              <Dribbble className="w-5 h-5" />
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

        {/* Newsletter Column */}
        <div className="space-y-6">
          <h4 className="font-sans font-bold text-white text-sm tracking-wider uppercase">Stay Updated</h4>
          <p className="text-slate-400 font-sans text-sm leading-relaxed">
            Subscribe to our newsletter to receive insights, tech trends, and agency updates.
          </p>
          <form onSubmit={handleSubscribe} className="relative flex items-center">
            <input
              type="email"
              required
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-slate-900 border border-slate-800 rounded-button py-2.5 pl-4 pr-12 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-primary transition-colors font-sans"
            />
            <button
              type="submit"
              className="absolute right-1.5 bg-primary hover:bg-primary-hover text-white p-1.5 rounded-button transition-colors focus:outline-none"
              aria-label="Subscribe"
            >
              {subscribed ? <Check className="w-4 h-4 text-white" /> : <Send className="w-4 h-4" />}
            </button>
          </form>
          {subscribed && (
            <span className="text-xs text-primary font-sans block animate-pulse">
              Subscribed successfully! Thank you.
            </span>
          )}
        </div>

      </div>

      {/* Bottom Footer Section */}
      <div className="max-w-7xl mx-auto px-6 py-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs font-sans text-slate-500 space-y-4 md:space-y-0">
        <div>
          &copy; {currentYear} Infinity Technologies LLC. All rights reserved.
        </div>
        <div className="flex space-x-6">
          <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-white transition-colors">Cookie Settings</a>
        </div>
      </div>
    </footer>
  );
}
