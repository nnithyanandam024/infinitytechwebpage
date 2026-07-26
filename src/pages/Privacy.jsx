import { motion } from 'framer-motion';
import { ShieldCheck, Lock, Eye, FileText, Mail, Server, UserCheck } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';

export default function Privacy() {
  const lastUpdated = "July 26, 2026";

  const sections = [
    {
      icon: Eye,
      title: "1. Information We Collect",
      content: `We collect information you provide directly to us when filling out our contact forms, requesting project proposals, subscribing to our newsletter, or communicating with us. This includes your name, email address (e.g. infinitytechnologies26@gmail.com), phone number (+91 93618 72943), company name, and project specifications.`
    },
    {
      icon: Server,
      title: "2. How We Use Your Information",
      content: `The information collected is used strictly to deliver, optimize, and maintain our enterprise software development services. Specifically, we use data to respond to project inquiries, process service agreements, send technical updates, and satisfy legal obligations.`
    },
    {
      icon: Lock,
      title: "3. Data Protection & Security",
      content: `We implement enterprise-grade encryption (TLS/SSL) in transit and AES-256 at rest. Access to personal and client data is strictly restricted to authorized engineering personnel subject to strict confidentiality agreements.`
    },
    {
      icon: UserCheck,
      title: "4. Third-Party Services & Analytics",
      content: `We do not sell, rent, or trade your personal information. We may utilize trusted third-party cloud infrastructure (such as Vercel, AWS, or Google Cloud) solely for hosting, analytics, and operational delivery under GDPR-compliant data processing addendums.`
    },
    {
      icon: FileText,
      title: "5. Your Data Rights & Control",
      content: `Under GDPR, CCPA, and applicable data privacy regulations, you have the right to request access to, correction of, or deletion of your personal data. You may also opt out of promotional communications at any time.`
    }
  ];

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      
      {/* Header Banner */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-6 mb-16">
        <Badge variant="primary" icon={ShieldCheck}>Privacy & Trust</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          Privacy Policy
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          At Infinity Technologies, your data privacy and security are fundamental. Learn how we safeguard your information across all our digital platforms.
        </p>
        <div className="text-xs text-slate-400 font-mono">
          Last Updated: {lastUpdated}
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-6 space-y-8">
        {sections.map((section, idx) => {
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

        {/* Contact Inquiry Card */}
        <Card className="p-6 md:p-8 bg-navy text-white rounded-card shadow-hover space-y-4 relative overflow-hidden" hoverScale={false}>
          <div className="flex items-center space-x-3 text-primary">
            <Mail className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-bold text-white">Privacy Officer Contact</h3>
          </div>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            If you have questions regarding this Privacy Policy or wish to exercise your data rights, please contact our Data Protection team directly:
          </p>
          <div className="space-y-1 text-sm font-sans pt-2">
            <div>
              <span className="text-slate-400">Email: </span>
              <a href="mailto:infinitytechnologies26@gmail.com" className="text-primary font-bold hover:underline">
                infinitytechnologies26@gmail.com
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
