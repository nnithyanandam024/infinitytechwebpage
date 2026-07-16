import { useState } from 'react';
import { motion } from 'framer-motion';
import { Award, Target, Rocket, Calendar, ArrowRight, Github, Linkedin, MessageSquare } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function About() {
  const [selectedMilestone, setSelectedMilestone] = useState(0);

  const team = [
    {
      name: 'Nithyanandan K',
      role: 'CEO & Founder',
      bio: 'Ex-Lead Software Engineer at AWS. 12+ years building distributed cloud products and scale-up engineering teams.',
      initials: 'NK',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Sarah Chen',
      role: 'CTO & Head of Engineering',
      bio: 'Deep tech enthusiast, passionate about React architectures and serverless backend setups. Formerly Netflix.',
      initials: 'SC',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Marcus Brody',
      role: 'Head of UI/UX & Design Systems',
      bio: 'Interaction engineer and Figma expert. Believer in strict typography grids, design tokens, and smooth motion.',
      initials: 'MB',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Jessica Vance',
      role: 'Principal Cloud Architect',
      bio: 'Kubernetes wizard and Terraform contributor. Specializes in multi-region failovers and auto-scaling logic.',
      initials: 'JV',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    }
  ];

  const milestones = [
    {
      year: '2018',
      title: 'Agency Founded',
      desc: 'Infinity Technologies was founded by Nithyanandan K in Seattle with a mission to deliver premium-grade custom software products for fast-growing companies.',
      details: 'Started as a team of 3 engineers in a co-working space. Delivered our first 5 web applications.'
    },
    {
      year: '2020',
      title: 'Series A Tech Partnerships',
      desc: 'Partnered with two major venture capital firms to act as the primary technology execution partner for their portfolio startups.',
      details: 'Grew the team to 12 engineers. Developed core proprietary dashboard layout modules.'
    },
    {
      year: '2022',
      title: 'Global Expansion & Remote Ops',
      desc: 'Opened offices in Chennai, India and transitioned to an office-hybrid engineering model, securing global talent.',
      details: 'Began supporting global enterprise architectures, cutting cloud costs and establishing CI/CD pipelines.'
    },
    {
      year: '2024',
      title: '150+ Digital Products Built',
      desc: 'Milestone achievement of shipping over 150 production-grade digital web/mobile applications globally.',
      details: 'Awarded Top Product Development Agency by regional reviews. Built custom design system tokens.'
    },
    {
      year: '2026',
      title: 'AI Engineering & Next-Gen Frameworks',
      desc: 'Launched our dedicated AI integration consulting branch to deploy fine-tuned local models and agentic pipelines.',
      details: 'Pioneered next-gen reactive systems using bleeding-edge React architectures.'
    }
  ];

  return (
    <div className="pt-20 pb-24 bg-background min-h-screen">
      
      {/* Introduction Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-6 pb-16 md:pt-10 md:pb-20 text-center space-y-6">
        <Badge variant="primary">About Infinity</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          We bridge the gap between engineering and vision
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          Infinity Technologies is a premium product development agency. We design, architect, and deploy software that drives commercial performance.
        </p>
      </section>

      {/* Mission / Values Section */}
      <section className="max-w-7xl mx-auto px-6 mb-24 grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          {
            icon: Target,
            title: 'Commercial Purpose',
            desc: 'We do not build software in a vacuum. Every layout grid, database cluster, and animation timing is engineered to serve a commercial growth target.'
          },
          {
            icon: Award,
            title: 'Technical Rigor',
            desc: 'We enforce strict code reviews, maintain high test coverage, configure robust automated security check pipelines, and reject lazy design shortcuts.'
          },
          {
            icon: Rocket,
            title: 'Absolute Transparency',
            desc: 'Weekly demos, live test builds, and direct shared communication channels with your lead engineers mean you never have to wonder what is happening.'
          }
        ].map((value, idx) => {
          const Icon = value.icon;
          return (
            <Card key={idx} hoverScale={true} className="space-y-6">
              <div className="bg-primary-tint p-4 rounded-2xl w-14 h-14 flex items-center justify-center">
                <Icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-sans font-bold text-lg text-navy">{value.title}</h3>
              <p className="text-body font-sans text-sm leading-relaxed">{value.desc}</p>
            </Card>
          );
        })}
      </section>

      {/* Interactive Milestones Timeline */}
      <section className="bg-white border-y border-border py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-6 space-y-16">
          <div className="text-center space-y-4">
            <Badge variant="primary">Our History</Badge>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy">Interactive Timeline</h2>
            <p className="text-body text-sm font-sans max-w-md mx-auto">
              Click the years below to explore our major engineering and agency milestones.
            </p>
          </div>

          {/* Timeline navigation */}
          <div className="relative flex justify-between items-center max-w-3xl mx-auto mb-12 px-4">
            {/* Horizontal line indicator */}
            <div className="absolute left-0 right-0 h-0.5 bg-slate-200 z-0 top-[22px]" />
            
            {milestones.map((milestone, idx) => (
              <button
                key={idx}
                onClick={() => setSelectedMilestone(idx)}
                className={`relative z-10 w-12 h-12 rounded-full font-sans font-bold text-sm flex items-center justify-center border transition-all duration-300 ${
                  selectedMilestone === idx
                    ? 'bg-primary text-white border-primary shadow-soft scale-110'
                    : 'bg-white text-body border-slate-200 hover:border-slate-400'
                }`}
              >
                {milestone.year.substring(2)}
              </button>
            ))}
          </div>

          {/* Timeline details container */}
          <motion.div
            key={selectedMilestone}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl mx-auto bg-slate-50 border border-border rounded-card p-6 md:p-8 space-y-4"
          >
            <div className="flex items-center space-x-2 text-primary font-bold text-xs uppercase tracking-widest">
              <Calendar className="w-4 h-4" />
              <span>Milestone: Year {milestones[selectedMilestone].year}</span>
            </div>
            <h3 className="text-2xl font-extrabold text-navy">
              {milestones[selectedMilestone].title}
            </h3>
            <p className="text-body font-sans text-sm md:text-base leading-relaxed">
              {milestones[selectedMilestone].desc}
            </p>
            <div className="bg-white border border-border p-4 rounded-xl text-xs text-slate-500 font-sans">
              <span className="font-bold text-navy block mb-1">Archived Data:</span>
              {milestones[selectedMilestone].details}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Grid Section */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-28 space-y-16">
        <div className="text-center space-y-4">
          <Badge variant="primary">Team Members</Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy">Meet our leadership</h2>
          <p className="text-body text-base font-sans max-w-md mx-auto">
            Experienced engineers and digital product leads passionate about crafting performant software.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {team.map((member, idx) => (
            <Card key={idx} hoverScale={true} className="flex flex-col justify-between text-center">
              <div className="space-y-6">
                
                {/* Initials Circle */}
                <div className="w-20 h-20 rounded-2xl bg-primary-tint border border-blue-100 mx-auto flex items-center justify-center">
                  <span className="text-primary font-extrabold text-2xl font-sans">{member.initials}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-sans font-bold text-lg text-navy">{member.name}</h3>
                  <span className="text-xs font-semibold text-primary uppercase tracking-wider block">
                    {member.role}
                  </span>
                  <p className="text-body font-sans text-xs leading-relaxed">
                    {member.bio}
                  </p>
                </div>

              </div>

              {/* Social Channels */}
              <div className="flex items-center justify-center space-x-4 pt-6 border-t border-border mt-6 text-slate-400">
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href={member.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
                  <Github className="w-4 h-4" />
                </a>
                <a href="/contact" className="hover:text-primary transition-colors">
                  <MessageSquare className="w-4 h-4" />
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-navy py-20 md:py-28 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center space-y-8">
          <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            Interested in joining our team?
          </h2>
          <p className="text-slate-400 font-sans text-base max-w-md mx-auto leading-relaxed">
            We are always searching for senior developers, designers, and DevOps engineers who value technical excellence.
          </p>
          <a href="/contact" className="inline-block">
            <Button variant="primary" className="px-8 py-4 text-base" icon={ArrowRight}>
              View Open Positions
            </Button>
          </a>
        </div>
      </section>

    </div>
  );
}
