import { motion } from 'framer-motion';
import { Scale, FileCode, CheckCircle2, ShieldAlert, Globe, HelpCircle } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';

export default function Terms() {
  const lastUpdated = "July 26, 2026";

  const termsSections = [
    {
      icon: Scale,
      title: "1. Acceptance of Terms",
      content: `By accessing or using the services, website, or applications provided by Infinity Technologies ("Company", "we", "us"), you agree to be legally bound by these Terms of Service. If you disagree with any portion of these terms, you must discontinue use immediately.`
    },
    {
      icon: FileCode,
      title: "2. Intellectual Property Rights",
      content: `All proprietary software, code, designs, frameworks, trade secrets, logos, and digital assets crafted by Infinity Technologies remain the intellectual property of Infinity Technologies unless explicitly assigned or transferred to clients via a written Master Services Agreement (MSA).`
    },
    {
      icon: CheckCircle2,
      title: "3. Scope of Services & Deliverables",
      content: `Custom software engineering, cloud architecture, and technical consulting deliverables are governed by individual Statements of Work (SOW) executed between Infinity Technologies and the client. Project timelines and technical specifications are outlined in respective contract terms.`
    },
    {
      icon: ShieldAlert,
      title: "4. Limitation of Liability",
      content: `To the maximum extent permitted by applicable law, Infinity Technologies shall not be liable for any indirect, incidental, consequential, or punitive damages resulting from your access to or inability to access our services or platform.`
    },
    {
      icon: Globe,
      title: "5. Governing Law & Dispute Resolution",
      content: `These terms shall be governed by and construed in accordance with international trade laws and local operating jurisdiction rules. Any dispute arising out of or related to these terms shall be submitted to binding arbitration.`
    }
  ];

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      
      {/* Header Banner */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-6 mb-16">
        <Badge variant="primary" icon={Scale}>Legal Terms</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          Terms of Service
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          Please review the legal terms and conditions governing the software development and technical consulting services provided by Infinity Technologies.
        </p>
        <div className="text-xs text-slate-400 font-mono">
          Last Updated: {lastUpdated}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-6 space-y-8">
        {termsSections.map((section, idx) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
            >
              <Card className="p-6 md:p-8 bg-white border border-border shadow-soft space-y-4" hoverScale={false}>
                <div className="flex items-center space-x-3 text-primary">
                  <div className="p-2.5 bg-primary-tint rounded-xl">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h2 className="text-xl font-bold text-navy">{section.title}</h2>
                </div>
                <p className="text-body font-sans text-sm md:text-base leading-relaxed pl-0 md:pl-12">
                  {section.content}
                </p>
              </Card>
            </motion.div>
          );
        })}

        {/* Legal Inquiries Contact */}
        <Card className="p-6 md:p-8 bg-navy text-white rounded-card shadow-hover space-y-4 relative overflow-hidden" hoverScale={false}>
          <div className="flex items-center space-x-3 text-primary">
            <HelpCircle className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-bold text-white">Questions & Legal Support</h3>
          </div>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            For questions regarding these Terms of Service or contract inquiries, please reach out to our legal department:
          </p>
          <div className="space-y-1 text-sm font-sans pt-2">
            <div>
              <span className="text-slate-400">Email: </span>
              <a href="mailto:infinitytech.admin@gmail.com" className="text-primary font-bold hover:underline break-all">
                infinitytech.admin@gmail.com
              </a>
            </div>
            <div>
              <span className="text-slate-400">Phone: </span>
              <a href="tel:+919361872943" className="text-primary font-bold hover:underline">
                +91 93618 72943
              </a>
            </div>
          </div>
        </Card>
      </section>

    </div>
  );
}
