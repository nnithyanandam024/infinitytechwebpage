import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Monitor, Smartphone, Cloud, Layers, Headphones, ArrowRight, Star, Users, Zap, Shield } from 'lucide-react';
import Button from '../components/ui/Button';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import DashboardMockup from '../components/visuals/DashboardMockup';

export default function Home() {
  const services = [
    { name: 'Web Development', icon: Monitor, desc: 'Enterprise-grade web applications tailored to your exact business specifications.' },
    { name: 'Mobile Development', icon: Smartphone, desc: 'Native and cross-platform mobile apps providing flawless user experiences.' },
    { name: 'Cloud Solutions', icon: Cloud, desc: 'Secure, scalable cloud architecture and automated DevOps integrations.' },
    { name: 'UI/UX Design', icon: Layers, desc: 'Stunning user interfaces and intuitive user journeys based on data.' },
    { name: 'Support & Maintenance', icon: Headphones, desc: '24/7 technical operations support keeping your software peak performing.' }
  ];

  const stats = [
    { value: '150+', label: 'Projects Completed' },
    { value: '99.2%', label: 'Client Satisfaction' },
    { value: '25+', label: 'Expert Engineers' },
    { value: '8+', label: 'Years in Business' }
  ];

  const features = [
    { title: 'Agile Framework', desc: 'Sprints, weekly demos, and transparent backlogs mean you are always in complete control.', icon: Zap },
    { title: 'Security First', desc: 'We build with SOC2 compliance guidelines, performing regular automated penetration testing.', icon: Shield },
    { title: 'Data-Driven Design', desc: 'Our visual interfaces are engineered based on analytical user behavior insights.', icon: Layers },
    { title: 'Dedicated Tech Leads', desc: 'Direct daily channels to a senior engineer who knows your codebase inside out.', icon: Users }
  ];

  return (
    <div className="pt-20 overflow-x-hidden bg-background">
      
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 pt-6 pb-16 md:pt-10 md:pb-24 lg:pt-12 lg:pb-32 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-8"
        >
          {/* Eyebrow Badge */}
          <Badge variant="primary">
            INNOVATE • DEVELOP • EXCEL
          </Badge>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-navy leading-[1.1] tracking-tight">
            We build software solutions that <span className="text-primary">empower your business</span>
          </h1>

          {/* Supporting paragraph */}
          <p className="text-lg md:text-xl text-body font-sans max-w-lg leading-relaxed">
            From startups to enterprises, we craft digital experiences that drive real results.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Link to="/contact">
              <Button variant="primary" className="w-full sm:w-auto px-8 py-4 text-base">
                Start a project
              </Button>
            </Link>
            <Link to="/work">
              <Button variant="secondary" className="w-full sm:w-auto px-8 py-4 text-base">
                View our work
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Right Dashboard Mockup */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="flex justify-center"
        >
          <DashboardMockup />
        </motion.div>
      </section>

      {/* Services Strip (Below the fold) */}
      <section className="max-w-7xl mx-auto px-6 pb-20 md:pb-28">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="bg-white border border-border rounded-[24px] shadow-soft p-6 md:p-8"
        >
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 md:gap-8 divide-y md:divide-y-0 lg:divide-x divide-border">
            {services.map((service, index) => {
              const Icon = service.icon;
              return (
                <div
                  key={index}
                  className={`flex flex-col items-center text-center p-4 space-y-4 hover:scale-[1.02] transition-transform duration-200 ${
                    index >= 2 ? 'pt-6 md:pt-4' : ''
                  } ${index === 2 ? 'col-span-2 md:col-span-1' : ''}`}
                >
                  <div className="bg-primary-tint p-4 rounded-2xl">
                    <Icon className="w-6 h-6 text-primary" strokeWidth={2} />
                  </div>
                  <h3 className="font-sans font-bold text-sm text-navy">{service.name}</h3>
                </div>
              );
            })}
          </div>
        </motion.div>
      </section>

      {/* Agency Stats/Metrics Section */}
      <section className="bg-navy py-20 md:py-28 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="space-y-2"
            >
              <div className="text-4xl md:text-5xl font-extrabold text-primary font-sans">
                {stat.value}
              </div>
              <div className="text-sm font-semibold text-slate-400 uppercase tracking-wider">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Value Proposition Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 space-y-16">
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <Badge variant="primary">Why Work With Us</Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy">
            Engineered for growth. Built for scale.
          </h2>
          <p className="text-body text-base font-sans leading-relaxed">
            We don't just write code. We partner with you to align your technology infrastructure directly with your commercial targets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card key={index} hoverScale={false} className="flex gap-6 items-start">
                <div className="bg-primary-tint p-4 rounded-2xl flex-shrink-0">
                  <Icon className="w-6 h-6 text-primary" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-lg text-navy">{feature.title}</h3>
                  <p className="text-body font-sans text-sm leading-relaxed">{feature.desc}</p>
                </div>
              </Card>
            );
          })}
        </div>
      </section>

      {/* Social Proof / Testimonials Section */}
      <section className="bg-white border-y border-border py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <Badge variant="primary">Client Stories</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy">Trusted by industry leaders</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                quote: "Infinity Technologies delivered our fintech platform three weeks ahead of schedule. The codebase is incredibly clean, and their tech lead was basically an extension of our in-house team.",
                author: "Sarah Jenkins",
                role: "CTO, FinFlow Solutions",
                rating: 5
              },
              {
                quote: "The cloud migration they engineered for our SaaS app has cut hosting costs by 42% while improving load times by 2x. Their attention to cloud security is truly outstanding.",
                author: "David Vance",
                role: "Director of Ops, CloudScale Inc",
                rating: 5
              },
              {
                quote: "Our new mobile application has an App Store rating of 4.9, largely thanks to the exquisite UI/UX design crafted by Infinity. They turned complex data into beautiful, simple flows.",
                author: "Elena Rostova",
                role: "Product VP, WellnessCart",
                rating: 5
              }
            ].map((test, index) => (
              <Card key={index} className="flex flex-col justify-between" hoverScale={true}>
                <div className="space-y-6">
                  {/* Stars */}
                  <div className="flex text-amber-400">
                    {[...Array(test.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-body font-sans text-sm italic leading-relaxed">
                    "{test.quote}"
                  </p>
                </div>
                <div className="flex items-center space-x-3 pt-6 border-t border-border mt-6">
                  <div className="w-10 h-10 rounded-full bg-primary-tint flex items-center justify-center text-primary font-bold text-sm">
                    {test.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-sans font-bold text-sm text-navy">{test.author}</h4>
                    <span className="text-[11px] font-sans font-medium text-slate-400">{test.role}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 text-center space-y-8">
        <h2 className="text-3xl md:text-5xl font-extrabold text-navy max-w-2xl mx-auto leading-tight">
          Ready to scale your software capabilities?
        </h2>
        <p className="text-body text-base md:text-lg font-sans max-w-md mx-auto leading-relaxed">
          Get in touch today for a free technical consultation with our engineering team.
        </p>
        <Link to="/contact" className="inline-block">
          <Button variant="primary" className="px-8 py-4 text-base" icon={ArrowRight}>
            Let's talk code
          </Button>
        </Link>
      </section>

    </div>
  );
}
