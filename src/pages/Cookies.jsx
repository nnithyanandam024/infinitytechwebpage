import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cookie, ShieldCheck, Check, Info, Save } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Cookies() {
  const [preferences, setPreferences] = useState({
    essential: true, // Always required
    analytics: true,
    marketing: false
  });

  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedPrefs = localStorage.getItem('infinitytech_cookie_prefs');
    if (savedPrefs) {
      try {
        setPreferences(JSON.parse(savedPrefs));
      } catch (e) {
        console.error('Failed to parse saved cookie preferences:', e);
      }
    }
  }, []);

  const handleToggle = (key) => {
    if (key === 'essential') return; // Cannot disable essential
    setPreferences((prev) => ({ ...prev, [key]: !prev[key] }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem('infinitytech_cookie_prefs', JSON.stringify(preferences));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="pt-24 pb-24 bg-background min-h-screen">
      
      {/* Header Banner */}
      <section className="max-w-4xl mx-auto px-6 text-center space-y-6 mb-16">
        <Badge variant="primary" icon={Cookie}>Privacy & Control</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          Cookie Settings & Policy
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          We use cookies to enhance your browsing experience, analyze web traffic, and personalize content. You can manage your preferences below.
        </p>
      </section>

      {/* Cookie Control Panel */}
      <section className="max-w-3xl mx-auto px-6 space-y-8">
        
        <Card className="p-6 md:p-8 bg-white border border-border shadow-soft space-y-8" hoverScale={false}>
          
          <div className="flex items-center justify-between border-b border-border pb-4">
            <h2 className="text-xl font-bold text-navy">Manage Cookie Preferences</h2>
            {saved && (
              <motion.span
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs font-bold text-green-600 bg-green-50 px-3 py-1 rounded-full border border-green-200 flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" /> Preferences Saved!
              </motion.span>
            )}
          </div>

          {/* Essential Cookies */}
          <div className="flex items-start justify-between space-x-4 pb-6 border-b border-slate-100">
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-base font-bold text-navy">Essential Cookies</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-slate-100 text-slate-600 rounded">
                  Required
                </span>
              </div>
              <p className="text-xs md:text-sm text-body leading-relaxed">
                Necessary for core site functionality, authentication, and security. These cookies cannot be turned off.
              </p>
            </div>
            <input
              type="checkbox"
              checked={preferences.essential}
              disabled
              className="w-5 h-5 accent-primary cursor-not-allowed opacity-80 mt-1"
            />
          </div>

          {/* Analytics Cookies */}
          <div className="flex items-start justify-between space-x-4 pb-6 border-b border-slate-100">
            <div className="space-y-1">
              <span className="text-base font-bold text-navy">Performance & Analytics Cookies</span>
              <p className="text-xs md:text-sm text-body leading-relaxed">
                Help us understand how visitors interact with our pages, measure performance, and fix usability bugs.
              </p>
            </div>
            <button
              onClick={() => handleToggle('analytics')}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                preferences.analytics ? 'bg-primary justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <motion.div className="w-4 h-4 rounded-full bg-white shadow-md" layout />
            </button>
          </div>

          {/* Marketing Cookies */}
          <div className="flex items-start justify-between space-x-4">
            <div className="space-y-1">
              <span className="text-base font-bold text-navy">Marketing & Advertising Cookies</span>
              <p className="text-xs md:text-sm text-body leading-relaxed">
                Used to deliver relevant announcements and measure campaign performance across developer platforms.
              </p>
            </div>
            <button
              onClick={() => handleToggle('marketing')}
              className={`w-12 h-6 flex items-center rounded-full p-1 transition-colors ${
                preferences.marketing ? 'bg-primary justify-end' : 'bg-slate-300 justify-start'
              }`}
            >
              <motion.div className="w-4 h-4 rounded-full bg-white shadow-md" layout />
            </button>
          </div>

          {/* Action Buttons */}
          <div className="pt-4 flex flex-col sm:flex-row gap-4 items-center justify-between">
            <div className="flex items-center space-x-2 text-xs text-slate-400">
              <Info className="w-4 h-4 text-primary flex-shrink-0" />
              <span>Your settings will be remembered on this browser device.</span>
            </div>
            <Button
              onClick={handleSave}
              variant="primary"
              className="w-full sm:w-auto px-6 py-3 text-xs flex items-center justify-center"
              icon={Save}
            >
              Save Preferences
            </Button>
          </div>

        </Card>

        {/* Informational Card */}
        <Card className="p-6 md:p-8 bg-slate-900 text-white rounded-card space-y-4 relative overflow-hidden" hoverScale={false}>
          <div className="flex items-center space-x-3 text-primary">
            <ShieldCheck className="w-6 h-6 text-primary" />
            <h3 className="text-lg font-bold text-white">Browser Control</h3>
          </div>
          <p className="text-slate-300 text-sm font-sans leading-relaxed">
            You can also block or clear cookies via your browser settings at any time. For support or privacy questions, contact us at{' '}
            <a href="mailto:infinitytech.admin@gmail.com" className="text-primary font-bold hover:underline break-all">
              infinitytech.admin@gmail.com
            </a>.
          </p>
        </Card>

      </section>

    </div>
  );
}
