import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, Smartphone, Cloud, Layers, Headphones, Check, ArrowRight, X, Terminal } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const ServiceIcon = selectedService?.icon;

  const services = [
    {
      id: 'web',
      name: 'Web Development',
      icon: Monitor,
      shortDesc: 'Enterprise-grade web applications tailored to your exact business specifications, engineered for performance.',
      longDesc: 'Our web development department focuses on building high-performance, responsive, and secure web applications. We use modern architecture like headless CMS, serverless APIs, and micro-frontend structures to ensure that your site scales seamlessly.',
      technologies: ['React (Vite/Next.js)', 'Node.js / Express', 'TypeScript', 'GraphQL / REST APIs', 'PostgreSQL / MongoDB', 'Tailwind CSS'],
      features: ['Server-Side Rendering (SSR)', 'SEO-Optimized Codebases', 'State-of-the-Art Security Audits', 'State Management & WebSockets'],
      motif: {
        title: 'API Performance',
        stat: '98ms avg response',
        details: 'GET /api/v1/checkout - 200 OK'
      }
    },
    {
      id: 'mobile',
      name: 'Mobile Development',
      icon: Smartphone,
      shortDesc: 'Native and cross-platform mobile apps providing flawless user experiences and offline capabilities.',
      longDesc: 'We construct beautiful, robust, and lightning-fast mobile apps for iOS and Android. Whether you need a fully native Swift/Kotlin codebase or a high-performance cross-platform Flutter/React Native build, we deliver a production-ready application.',
      technologies: ['React Native', 'Flutter', 'Swift (iOS)', 'Kotlin (Android)', 'Firebase Services', 'App Store Deployments'],
      features: ['Offline Syncing Enabled', 'Biometric Authentication', 'Push Notifications Integration', 'Background Geolocation Tracking'],
      motif: {
        title: 'Build Diagnostics',
        stat: '0 warnings',
        details: 'Release-prod.ipa (32.4MB)'
      }
    },
    {
      id: 'cloud',
      name: 'Cloud Solutions',
      icon: Cloud,
      shortDesc: 'Secure, scalable cloud architecture and automated DevOps integrations to maximize uptime.',
      longDesc: 'Scale your infrastructure safely with our AWS, Google Cloud, and Azure consulting services. We implement Infrastructure as Code (IaC) utilizing Terraform and construct robust CI/CD pipelines to ensure automatic, zero-downtime deployments.',
      technologies: ['Amazon Web Services (AWS)', 'Google Cloud Platform (GCP)', 'Kubernetes & Docker', 'Terraform (IaC)', 'GitHub Actions / CircleCI', 'Redis / Memcached'],
      features: ['Auto-scaling Node Clusters', 'Multi-region Redundancy', 'Real-time Datadog Monitoring', 'Database Optimization & Clustering'],
      motif: {
        title: 'Cluster Health',
        stat: '100% healthy',
        details: '12 active nodes online'
      }
    },
    {
      id: 'uiux',
      name: 'UI/UX Design',
      icon: Layers,
      shortDesc: 'Stunning user interfaces and intuitive user journeys based on data and consumer psychology.',
      longDesc: 'We design digital products that look stunning and feel completely natural to use. Our designs are based on quantitative analytics, thorough competitive research, interactive wireframing, and constant user testing iterations.',
      technologies: ['Figma Pro', 'Adobe Creative Suite', 'Principle (Prototyping)', 'UserTesting.com', 'Storybook UI Framework', 'Tailwind Systems'],
      features: ['Custom Interactive Prototypes', 'Design System Architecture', 'Accessibility Compliance (WCAG)', 'Conversion Rate Optimization (CRO)'],
      motif: {
        title: 'Figma Token Sync',
        stat: '42 design tokens',
        details: 'Sync successful: theme.json'
      }
    },
    {
      id: 'support',
      name: 'Support & Maintenance',
      icon: Headphones,
      shortDesc: '24/7 technical operations support keeping your software peak performing and up-to-date.',
      longDesc: 'Rest easy knowing that your production software is monitored 24 hours a day, 7 days a week. We provide regular security patches, dependency updates, database backups, bug fixing support, and SLA-backed response times.',
      technologies: ['Sentry Crash Reporting', 'New Relic', 'Jira Service Management', 'Slack Dev Alert Channels', 'AWS CloudWatch', 'PagerDuty'],
      features: ['SLA-backed Response Times', 'Weekly Security Patching', 'Automated Database Backups', 'Continuous Code Refactoring'],
      motif: {
        title: 'SLA Dashboard',
        stat: '99.99% uptime',
        details: '0 incidents reported (30 days)'
      }
    }
  ];

  return (
    <div className="pt-20 pb-24 bg-background min-h-screen">
      
      {/* Title & Introduction */}
      <section className="max-w-4xl mx-auto px-6 pt-6 pb-16 md:pt-10 md:pb-20 text-center space-y-6">
        <Badge variant="primary">Our Expertise</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          Services designed to power modern digital products
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          From initial system architecture to continuous deployment, we handle the technical heavy lifting so you can focus on scaling your operations.
        </p>
      </section>

      {/* Services Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.map((service) => {
          const Icon = service.icon;
          return (
            <Card
              key={service.id}
              className="flex flex-col justify-between min-h-[380px] relative overflow-hidden group"
              hoverScale={true}
            >
              {/* Top Details */}
              <div className="space-y-6">
                <div className="flex justify-between items-start">
                  <div className="bg-primary-tint p-4 rounded-2xl">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  {/* Floating Motif inside card */}
                  <div className="bg-slate-50 border border-border rounded-lg p-2 text-[10px] font-sans text-slate-400 opacity-60 group-hover:opacity-100 transition-opacity">
                    <span className="font-semibold text-navy block text-[11px]">{service.motif.title}</span>
                    <span>{service.motif.stat}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h2 className="text-xl md:text-2xl font-bold text-navy">{service.name}</h2>
                  <p className="text-body font-sans text-sm leading-relaxed">
                    {service.shortDesc}
                  </p>
                </div>
              </div>

              {/* Action Button & Tech Tags */}
              <div className="pt-6 border-t border-border mt-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {service.technologies.slice(0, 3).map((tech, idx) => (
                    <span key={idx} className="bg-slate-100 border border-slate-200 text-slate-600 text-[10px] px-2 py-0.5 rounded-full font-semibold">
                      {tech}
                    </span>
                  ))}
                  {service.technologies.length > 3 && (
                    <span className="text-slate-400 text-[10px] font-semibold flex items-center">
                      +{service.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <Button
                  onClick={() => setSelectedService(service)}
                  variant="secondary"
                  className="w-full flex justify-between items-center py-3 text-xs"
                  icon={ArrowRight}
                >
                  Learn more & details
                </Button>
              </div>
            </Card>
          );
        })}
      </section>

      {/* Floating Detailed Modal */}
      <AnimatePresence>
        {selectedService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white border border-border w-full max-w-2xl rounded-card overflow-hidden shadow-hover relative z-10 p-6 md:p-8"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedService(null)}
                className="absolute right-4 top-4 text-slate-400 hover:text-navy transition-colors focus:outline-none"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Service Info */}
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="bg-primary-tint p-4 rounded-2xl">
                    {ServiceIcon && <ServiceIcon className="w-8 h-8 text-primary" />}
                  </div>
                  <div>
                    <h2 className="text-2xl font-extrabold text-navy">{selectedService.name}</h2>
                    <span className="text-xs font-semibold text-primary uppercase tracking-wider">Infinity Service Suite</span>
                  </div>
                </div>

                <p className="text-body font-sans text-sm md:text-base leading-relaxed">
                  {selectedService.longDesc}
                </p>

                {/* Key Features & Tech Details */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-border">
                  
                  {/* Features */}
                  <div className="space-y-3">
                    <h4 className="font-sans font-bold text-sm text-navy uppercase tracking-wider">Key Deliverables</h4>
                    <ul className="space-y-2">
                      {selectedService.features.map((feat, idx) => (
                        <li key={idx} className="flex items-start text-xs font-sans text-slate-600">
                          <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech stack */}
                  <div className="space-y-3">
                    <h4 className="font-sans font-bold text-sm text-navy uppercase tracking-wider">Core Technologies</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedService.technologies.map((tech, idx) => (
                        <span key={idx} className="bg-primary-tint border border-blue-100 text-primary text-xs px-2.5 py-1 rounded-full font-semibold">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                </div>

                {/* Floating Motif Preview inside modal */}
                <div className="bg-slate-50 border border-border rounded-xl p-4 flex justify-between items-center">
                  <div className="flex items-center space-x-2.5">
                    <Terminal className="w-4 h-4 text-primary" />
                    <span className="font-sans text-xs font-semibold text-navy">{selectedService.motif.title}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-sans text-xs text-primary font-bold block">{selectedService.motif.stat}</span>
                    <span className="text-[10px] text-slate-400 font-sans">{selectedService.motif.details}</span>
                  </div>
                </div>

                {/* Footer Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 pt-4">
                  <a href="/contact" className="w-full">
                    <Button variant="primary" className="w-full py-3.5 text-sm">
                      Get Started with {selectedService.name}
                    </Button>
                  </a>
                  <Button
                    onClick={() => setSelectedService(null)}
                    variant="secondary"
                    className="w-full sm:w-auto px-6 py-3.5 text-sm"
                  >
                    Close Window
                  </Button>
                </div>

              </div>

            </motion.div>

          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
