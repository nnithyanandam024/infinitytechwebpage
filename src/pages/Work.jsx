import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Star, ExternalLink, Activity, DollarSign, Users, Award } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedProject, setSelectedProject] = useState(null);

  const categories = ['All', 'Web App', 'Mobile App', 'Cloud / DevOps', 'UI/UX Design'];

  const projects = [
    {
      id: 'swiftcart',
      title: 'SwiftCart E-Commerce Platform',
      category: 'Web App',
      shortDesc: 'A fast, responsive online store and order management dashboard built for a retail brand.',
      gradient: 'from-blue-600 to-indigo-700',
      client: 'SwiftCart Retail',
      duration: '4 Weeks',
      techs: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Stripe'],
      metrics: [
        { label: 'Page Load Speed', value: '2x Faster', icon: Activity },
        { label: 'Checkout Conversion', value: '+35%', icon: DollarSign },
        { label: 'Mobile Score', value: '100/100', icon: Award }
      ],
      challenge: 'SwiftCart had an outdated online store that loaded slowly on mobile phones, causing customers to leave before completing purchases.',
      solution: 'Suganth G and Nithyanandam N built a clean React web application with a simple one-page Stripe checkout and quick product search.',
      results: 'Page load times dropped under 1 second, increasing checkout conversion rates by 35% within the first month of launch.',
      quote: {
        text: "Suganth G and Nithyanandam N built a beautiful online shop that our customers love using. Sales increased right after launch!",
        author: "Karthik Raja",
        role: "Founder, SwiftCart Retail"
      }
    },
    {
      id: 'freshbite',
      title: 'FreshBite Food Delivery App',
      category: 'Mobile App',
      shortDesc: 'An easy-to-use iOS and Android mobile app for local food ordering and live delivery tracking.',
      gradient: 'from-emerald-500 to-teal-600',
      client: 'FreshBite Express',
      duration: '6 Weeks',
      techs: ['React Native', 'Firebase', 'Redux', 'Tailwind CSS', 'Google Maps API'],
      metrics: [
        { label: 'Store Rating', value: '4.9 Stars', icon: Star },
        { label: 'Orders Processed', value: '10K+', icon: Users },
        { label: 'Order Placement', value: '< 2s', icon: Activity }
      ],
      challenge: 'FreshBite wanted a friendly mobile application so local customers could order food items and track delivery drivers in real time.',
      solution: 'Mithun R S developed an intuitive mobile application connected to Firebase for instant order notifications and live map tracking.',
      results: 'Achieved a 4.9-star rating on the App Store with over 10,000 orders placed seamlessly in the first 2 months.',
      quote: {
        text: "Mithun R S made our food ordering app so clean and simple. Our customers order through it every day without any hassle!",
        author: "Anitha Sundaram",
        role: "Operations Head, FreshBite Express"
      }
    },
    {
      id: 'cloudscale',
      title: 'Business Cloud Hosting & Security',
      category: 'Cloud / DevOps',
      shortDesc: 'Modern cloud hosting setup with automatic daily database backups and SSL security for a growing business.',
      gradient: 'from-violet-600 to-fuchsia-700',
      client: 'CloudScale Services',
      duration: '2 Weeks',
      techs: ['AWS EC2', 'Docker', 'GitHub Actions', 'Nginx', 'SSL Security'],
      metrics: [
        { label: 'Hosting Cost Saved', value: '50%', icon: DollarSign },
        { label: 'Uptime Achieved', value: '99.9%', icon: Activity },
        { label: 'Daily Backups', value: 'Automated', icon: Award }
      ],
      challenge: 'The client experienced frequent website outages and high hosting bills on their old web server provider.',
      solution: 'Sabareesh S S migrated their web application to a secure AWS cloud server with automatic SSL encryption and daily database backups.',
      results: 'Cut monthly hosting expenses by 50% while guaranteeing 99.9% uptime and eliminating server downtime.',
      quote: {
        text: "Sabareesh S S cleaned up our web servers and saved us hundreds of dollars a month on hosting. Highly recommended!",
        author: "Arun Kumar",
        role: "Tech Lead, CloudScale Services"
      }
    },
    {
      id: 'apexlogistics',
      title: 'Apex Logistics Website Redesign',
      category: 'UI/UX Design',
      shortDesc: 'A modern, professional website redesign and custom customer portal for a regional logistics business.',
      gradient: 'from-rose-500 to-orange-600',
      client: 'Apex Logistics',
      duration: '3 Weeks',
      techs: ['Figma', 'React', 'Tailwind CSS', 'Responsive UI'],
      metrics: [
        { label: 'Client Inquiries', value: '+45%', icon: Activity },
        { label: 'Design Tokens', value: 'Clean Grid', icon: Users },
        { label: 'Mobile Compatibility', value: '100%', icon: Award }
      ],
      challenge: 'Apex Logistics had an old website that looked confusing on mobile screens and failed to showcase their services effectively.',
      solution: 'Suganth G and Mithun R S redesigned the website layout in Figma and built a responsive, clear UI using React and Tailwind CSS.',
      results: 'Inquiry form submissions rose by 45% thanks to clear service navigation and an attractive mobile layout.',
      quote: {
        text: "The Infinity team gave our business a fresh, professional online look. Our clients constantly compliment our new site!",
        author: "S. Ramachandran",
        role: "Director, Apex Logistics"
      }
    }
  ];

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter);

  return (
    <div className="pt-20 pb-24 bg-background min-h-screen">
      
      {/* Title & Introduction */}
      <section className="max-w-4xl mx-auto px-6 pt-6 pb-16 md:pt-10 md:pb-20 text-center space-y-6">
        <Badge variant="primary">Our Work</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          Real projects built for growing businesses
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          Explore real-world web stores, mobile apps, cloud setups, and website redesigns engineered by our 4-developer core team.
        </p>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-6 mb-12 flex flex-wrap gap-3 justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setActiveFilter(cat)}
            className={`px-5 py-2.5 rounded-full font-sans font-bold text-xs tracking-wider uppercase transition-all duration-200 ${
              activeFilter === cat
                ? 'bg-primary text-white shadow-soft'
                : 'bg-white border border-border text-body hover:border-slate-300 hover:text-navy'
            }`}
          >
            {cat}
          </button>
        ))}
      </section>

      {/* Projects Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              key={project.id}
            >
              <Card
                onClick={() => setSelectedProject(project)}
                className="flex flex-col h-full overflow-hidden relative group p-0 md:p-0"
                hoverScale={true}
              >
                {/* Visual Thumbnail */}
                <div className={`w-full h-56 bg-gradient-to-tr ${project.gradient} relative flex items-center justify-center p-8 text-white`}>
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-200" />
                  <div className="z-10 text-center space-y-2">
                    <span className="bg-white/20 text-white text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-sm">
                      {project.category}
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold">{project.title}</h3>
                  </div>
                  {/* Floating badge motif */}
                  <div className="absolute bottom-4 right-4 bg-white text-navy p-2 rounded-full shadow-soft opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                    <ArrowRight className="w-4 h-4 text-primary" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 md:p-8 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-400 font-semibold font-sans">
                      <span>Client: {project.client}</span>
                      <span>{project.duration}</span>
                    </div>
                    <p className="text-body font-sans text-sm leading-relaxed">
                      {project.shortDesc}
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-4 border-t border-border mt-4">
                    {project.techs.map((tech, idx) => (
                      <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* Case Study Full Screen Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white border border-border w-full max-w-4xl rounded-card overflow-hidden shadow-hover relative z-10 max-h-[90vh] flex flex-col"
            >
              
              {/* Header Visual */}
              <div className={`w-full bg-gradient-to-tr ${selectedProject.gradient} p-8 text-white relative flex-shrink-0`}>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute right-4 top-4 text-white/80 hover:text-white bg-black/20 hover:bg-black/40 p-2 rounded-full transition-colors focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
                <div className="space-y-2 mt-4 max-w-xl">
                  <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-sm">
                    {selectedProject.category}
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold">{selectedProject.title}</h2>
                  <p className="text-white/80 font-sans text-sm md:text-base leading-relaxed">
                    {selectedProject.shortDesc}
                  </p>
                </div>
              </div>

              {/* Scrollable Content */}
              <div className="overflow-y-auto p-6 md:p-8 space-y-8">
                
                {/* Key Metrics Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {selectedProject.metrics.map((metric, idx) => {
                    const Icon = metric.icon;
                    return (
                      <div key={idx} className="bg-slate-50 border border-border p-4 rounded-xl flex items-center space-x-4">
                        <div className="bg-primary-tint p-3 rounded-xl flex-shrink-0">
                          <Icon className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <div className="text-xl font-extrabold text-navy font-sans">{metric.value}</div>
                          <span className="text-[11px] font-sans font-semibold text-slate-400 uppercase tracking-wider">
                            {metric.label}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Challenge & Solution Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-4 border-t border-border">
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-navy">The Challenge</h3>
                    <p className="text-body font-sans text-sm leading-relaxed">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-navy">Our Solution</h3>
                    <p className="text-body font-sans text-sm leading-relaxed">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Results & Technologies */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-6 border-t border-border">
                  
                  {/* Results info */}
                  <div className="md:col-span-2 space-y-3">
                    <h3 className="text-lg font-bold text-navy">The Results</h3>
                    <p className="text-body font-sans text-sm leading-relaxed">
                      {selectedProject.results}
                    </p>
                  </div>

                  {/* Tech stack bullets */}
                  <div className="space-y-3">
                    <h3 className="text-lg font-bold text-navy">Tech Stack</h3>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedProject.techs.map((tech, idx) => (
                        <span key={idx} className="bg-primary-tint border border-blue-100 text-primary text-xs px-2.5 py-1 rounded-full font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Client Quote */}
                <div className="bg-slate-50 border border-border rounded-xl p-6 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 text-slate-200 font-serif text-8xl leading-none pointer-events-none select-none">
                    ”
                  </div>
                  <div className="space-y-4 relative z-10">
                    <p className="text-body font-sans text-sm italic leading-relaxed">
                      "{selectedProject.quote.text}"
                    </p>
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary-tint flex items-center justify-center text-primary font-bold text-xs">
                        {selectedProject.quote.author.charAt(0)}
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-xs text-navy">{selectedProject.quote.author}</h4>
                        <span className="text-[10px] font-sans font-medium text-slate-400">{selectedProject.quote.role}</span>
                      </div>
                    </div>
                  </div>
                </div>

              </div>

              {/* Modal Footer */}
              <div className="border-t border-border p-6 flex justify-end space-x-4 flex-shrink-0 bg-slate-50">
                <Button variant="secondary" onClick={() => setSelectedProject(null)} className="px-6 py-2.5 text-xs">
                  Close Case Study
                </Button>
                <a href="/contact">
                  <Button variant="primary" className="px-6 py-2.5 text-xs" icon={ExternalLink}>
                    Discuss similar project
                  </Button>
                </a>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
