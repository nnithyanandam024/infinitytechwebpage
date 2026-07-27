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
      name: 'Suganth G',
      role: 'Lead Frontend Developer',
      email: 'suganthg.infinitytech26@gmail.com',
      bio: 'Expert in modern React ecosystem, interactive UI architecture, and high-performance web applications.',
      initials: 'SG',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Mithun R S',
      role: 'Full Stack Developer',
      email: 'mithunrs.infinitytech26@gmail.com',
      bio: 'Specialist in end-to-end web setups, microservices, database design, and scalable client-server pipelines.',
      initials: 'MR',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Sabareesh S S',
      role: 'Backend & Cloud Developer',
      email: 'sabareeshss.infinitytech26@gmail.com',
      bio: 'Focuses on serverless backends, REST/GraphQL APIs, cloud infrastructure, and DevOps automation.',
      initials: 'SS',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Nithyanandam N',
      role: 'Core Developer & Tech Lead',
      email: 'nithyanandamn.infinitytech26@gmail.com',
      bio: 'Drives technical vision, system architecture, performance optimization, and developer workflow rigor.',
      initials: 'NN',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    },
    {
      name: 'Kavin S',
      role: 'Software & UI Engineer',
      email: 'kavins.infinitytech26@gmail.com',
      bio: 'Specializes in responsive web components, state management, and modern frontend user experiences.',
      initials: 'KS',
      linkedin: 'https://linkedin.com',
      github: 'https://github.com'
    }
  ];

  const milestones = [
    {
      year: '2025',
      title: 'Agency Founded',
      desc: 'Infinity Technologies was established by Suganth G, Mithun R S, Sabareesh S S, and Nithyanandam N with a mission to deliver modern digital products.',
      details: 'Assembled core engineering team, laying down foundational design systems and dev pipelines.'
    },
    {
      year: '2025',
      title: 'First Client Deployments',
      desc: 'Delivered initial high-impact web apps and cloud integrations for fast-growing startup clients.',
      details: 'Built custom React dashboard components and automated serverless backend infrastructure.'
    },
    {
      year: '2026',
      title: 'Cloud & AI Expansion',
      desc: 'Expanded agency service offerings to include custom AI integrations, local agent workflows, and cloud DevOps.',
      details: 'Achieved 100% on-time delivery across all client sprints with zero production downtime.'
    },
    {
      year: '2026',
      title: '15+ Products Shipped',
      desc: 'Successfully engineered and shipped over 15 production web and mobile platforms.',
      details: 'Recognized for clean codebases, sub-100ms response times, and exceptional UX design standards.'
    },
    {
      year: '2026',
      title: 'Team Expansion',
      desc: 'Welcomed Kavin S to the core engineering team to expand our frontend engineering capabilities.',
      details: 'Strengthening UI/UX engineering, accessibility benchmarks, and client support operations.'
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
          <Badge variant="primary">Core Team</Badge>
          <h2 className="text-3xl md:text-4xl font-extrabold text-navy">Meet our developers</h2>
          <p className="text-body text-base font-sans max-w-md mx-auto">
            Five dedicated core developers crafting fast, performant, and modern digital applications.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {team.map((member, idx) => (
            <Card key={idx} hoverScale={true} className="flex flex-col justify-between text-center p-6">
              <div className="space-y-5">
                
                {/* Initials Circle */}
                <div className="w-16 h-16 rounded-2xl bg-primary-tint border border-blue-100 mx-auto flex items-center justify-center">
                  <span className="text-primary font-extrabold text-xl font-sans">{member.initials}</span>
                </div>

                <div className="space-y-1.5">
                  <h3 className="font-sans font-bold text-base text-navy">{member.name}</h3>
                  <span className="text-[11px] font-semibold text-primary uppercase tracking-wider block">
                    {member.role}
                  </span>
                  <a
                    href={`mailto:${member.email}`}
                    title={member.email}
                    className="text-[10px] text-slate-500 font-sans font-medium hover:text-primary transition-colors block whitespace-nowrap overflow-hidden text-ellipsis pt-1"
                  >
                    {member.email}
                  </a>
                  <p className="text-body font-sans text-xs leading-relaxed pt-2">
                    {member.bio}
                  </p>
                </div>

              </div>

              {/* Social Channels */}
              <div className="flex items-center justify-center space-x-3 pt-4 border-t border-border mt-4 text-slate-400">
                <a href={member.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="LinkedIn">
                  <Linkedin className="w-4 h-4" />
                </a>
                <a href={member.github} target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors" aria-label="GitHub">
                  <Github className="w-4 h-4" />
                </a>
                <a href={`mailto:${member.email}`} className="hover:text-primary transition-colors" aria-label="Email">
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
