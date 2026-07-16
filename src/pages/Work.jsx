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
      id: 'finflow',
      title: 'FinFlow Wealth Manager',
      category: 'Web App',
      shortDesc: 'A high-performance algorithmic wealth advisory and digital portfolio suite built for banking institutions.',
      gradient: 'from-blue-600 to-indigo-700',
      client: 'FinFlow Solutions Ltd',
      duration: '4 Months',
      techs: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Chart.js'],
      metrics: [
        { label: 'Uptime', value: '99.99%', icon: Activity },
        { label: 'Transactions Processed', value: '$1.2B+', icon: DollarSign },
        { label: 'Security Score', value: 'A+ Class', icon: Award }
      ],
      challenge: 'FinFlow required a highly reliable dashboard capable of displaying complex real-time algorithmic market metrics to thousands of concurrent retail investors without introducing layout latency or data drops.',
      solution: 'We engineered a fully optimized React single-page dashboard utilizing responsive state managers and custom SVG rendering techniques. The frontend communicates with a clustered Node.js backend over secure WebSockets.',
      results: 'The application handles over 10,000 active websocket connections concurrently with sub-100ms updates, improving user retention rates by 34% within the first month of deployment.',
      quote: {
        text: "Infinity Technologies delivered our fintech platform three weeks ahead of schedule. The codebase is incredibly clean, and their tech lead was basically an extension of our in-house team.",
        author: "Sarah Jenkins",
        role: "CTO, FinFlow Solutions"
      }
    },
    {
      id: 'wellcart',
      title: 'WellnessCart Mobile Companion',
      category: 'Mobile App',
      shortDesc: 'Cross-platform health and fitness tracking application with offline-first synchronization.',
      gradient: 'from-emerald-500 to-teal-600',
      client: 'WellnessCart Inc',
      duration: '5 Months',
      techs: ['React Native', 'Firebase', 'Redux Toolkit', 'Tailwind CSS', 'Node.js', 'MongoDB'],
      metrics: [
        { label: 'Active Users', value: '250K+', icon: Users },
        { label: 'App Store Rating', value: '4.9 Stars', icon: Star },
        { label: 'Offline Sync Speed', value: '< 2s', icon: Activity }
      ],
      challenge: 'Users frequently lost connectivity while exercising in gyms or remote outdoor tracks, resulting in local logs of health progress getting desynchronized or permanently lost.',
      solution: 'We implemented a custom local WatermelonDB offline-first synchronization engine that caches all actions locally and automatically performs optimistic syncing once a secure data connection is recovered.',
      results: 'App rating spiked to 4.9 stars, and customer support reports relating to data loss dropped to absolute zero.',
      quote: {
        text: "Our new mobile application has an App Store rating of 4.9, largely thanks to the exquisite UI/UX design crafted by Infinity. They turned complex data into beautiful, simple flows.",
        author: "Elena Rostova",
        role: "Product VP, WellnessCart"
      }
    },
    {
      id: 'cloudmigrate',
      title: 'Enterprise SaaS Cloud Migration',
      category: 'Cloud / DevOps',
      shortDesc: 'Complete infrastructure overhaul migrating a legacy retail platform into a serverless AWS architecture.',
      gradient: 'from-violet-600 to-fuchsia-700',
      client: 'CloudScale Retail Corp',
      duration: '3 Months',
      techs: ['AWS Lambda', 'Terraform', 'Docker', 'Kubernetes', 'GitHub Actions', 'DynamoDB'],
      metrics: [
        { label: 'Hosting Costs Cut', value: '42%', icon: DollarSign },
        { label: 'Uptime achieved', value: '99.999%', icon: Activity },
        { label: 'Deploy time cut', value: 'from 2h to 6m', icon: Award }
      ],
      challenge: 'CloudScale suffered frequent server failures during high-traffic promotional periods, costing thousands in lost transactions due to hosting bottlenecks and database locking.',
      solution: 'We containerized their application stack and migrated it to a serverless autoscaling Kubernetes setup on AWS, configuring Terraform for rapid infrastructure provisioning.',
      results: 'Uptime rose to 99.999% and the system handled Black Friday traffic peaks without a single error, while server hosting costs were reduced by 42% because of automated off-peak scale downs.',
      quote: {
        text: "The cloud migration they engineered for our SaaS app has cut hosting costs by 42% while improving load times by 2x. Their attention to cloud security is truly outstanding.",
        author: "David Vance",
        role: "Director of Ops, CloudScale Inc"
      }
    },
    {
      id: 'medicaldash',
      title: 'Aura Health UI/UX Design System',
      category: 'UI/UX Design',
      shortDesc: 'A unified digital design language and responsive web interface designed for medical staff workflows.',
      gradient: 'from-rose-500 to-orange-600',
      client: 'Aura Health Networks',
      duration: '2.5 Months',
      techs: ['Figma', 'Storybook', 'Tailwind CSS', 'WCAG Accessibility Standards'],
      metrics: [
        { label: 'Workflow Efficiency', value: '+35%', icon: Activity },
        { label: 'Staff Training Time', value: '-60%', icon: Users },
        { label: 'Accessibility Compliance', value: 'Level AAA', icon: Award }
      ],
      challenge: 'Medical staff reported feeling overwhelmed by the dense and confusing layout of the legacy patient care system, leading to transcription mistakes and slow response times.',
      solution: 'We conducted detailed on-site field user interviews and engineered a modern, high-contrast, clean UI design system, documenting reusable components inside Storybook.',
      results: 'Medical staff workflow efficiency improved by 35% and training times for new nursing hires were slashed by 60% due to the intuitive interface design.',
      quote: {
        text: "Infinity's design methodology is exceptionally rigorous. They didn't just design screens; they engineered an entire UI language that has streamlined patient care.",
        author: "Dr. Marcus Brody",
        role: "Chief of Staff, Aura Networks"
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
          Case studies in digital engineering excellence
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          Explore how we help companies worldwide translate complex software engineering requirements into market-leading digital products.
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
