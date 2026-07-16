import { motion } from 'framer-motion';
import { Search, ChevronDown, Code } from 'lucide-react';

export default function DashboardMockup() {
  // Parallax floating variants
  const floatAnim = (delay = 0, duration = 6) => ({
    animate: {
      y: [0, -12, 0],
    },
    transition: {
      duration: duration,
      repeat: Infinity,
      repeatType: "reverse",
      ease: "easeInOut",
      delay: delay,
    }
  });

  return (
    <div className="relative w-full max-w-[640px] h-[480px] select-none flex items-center justify-center">
      
      {/* Background connecting wavy line (SVG) */}
      <div className="absolute inset-0 z-0 pointer-events-none opacity-60">
        <svg viewBox="0 0 600 400" className="w-full h-full">
          <motion.path
            d="M 50,300 C 150,320 200,180 300,280 C 400,380 480,180 580,240"
            fill="none"
            stroke="#2563EB"
            strokeWidth="3"
            strokeDasharray="8 8"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 0.7 }}
            transition={{ duration: 2.5, ease: "easeOut" }}
          />
          {/* Pulsing points along the path */}
          <motion.circle
            cx="300"
            cy="280"
            r="6"
            fill="#2563EB"
            animate={{ scale: [1, 1.8, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
          <motion.circle
            cx="480"
            cy="225"
            r="4"
            fill="#2563EB"
            animate={{ scale: [1, 1.5, 1] }}
            transition={{ duration: 1.5, repeat: Infinity, delay: 0.5 }}
          />
        </svg>
      </div>

      {/* LEFT CARD: Analytics Card */}
      <motion.div
        {...floatAnim(0.5, 5.5)}
        className="absolute left-4 top-[10%] w-[240px] bg-white border border-border rounded-card p-5 shadow-soft z-10"
      >
        <div className="flex items-center justify-between mb-4 border-b border-border pb-2">
          <span className="font-sans font-bold text-xs text-navy">Analytics</span>
          <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
        </div>
        
        {/* Metric 1 */}
        <div className="space-y-1 mb-4">
          <div className="text-[11px] font-sans font-semibold text-slate-400">Revenue</div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-bold font-sans text-navy">$24,980</span>
            <span className="text-[10px] font-bold font-sans text-success bg-green-50 px-1.5 py-0.5 rounded-full flex items-center">
              +12.5%
            </span>
          </div>
        </div>

        {/* Metric 2 */}
        <div className="space-y-1 mb-4">
          <div className="text-[11px] font-sans font-semibold text-slate-400">Active Users</div>
          <div className="flex items-baseline justify-between">
            <span className="text-xl font-bold font-sans text-navy">8,642</span>
            <span className="text-[10px] font-bold font-sans text-success bg-green-50 px-1.5 py-0.5 rounded-full flex items-center">
              +8.1%
            </span>
          </div>
        </div>

        {/* Chart inside Analytics Card */}
        <div className="w-full h-16 pt-2">
          <svg className="w-full h-full" viewBox="0 0 200 60">
            <defs>
              <linearGradient id="gradient-blue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#2563EB" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#2563EB" stopOpacity="0.0" />
              </linearGradient>
            </defs>
            {/* Area */}
            <motion.path
              d="M 0,60 C 30,45 60,50 90,30 C 120,10 150,40 200,15 L 200,60 L 0,60 Z"
              fill="url(#gradient-blue)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
            />
            {/* Line */}
            <motion.path
              d="M 0,60 C 30,45 60,50 90,30 C 120,10 150,40 200,15"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2.5"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.5, delay: 0.5 }}
            />
          </svg>
        </div>
      </motion.div>

      {/* OVERLAY CODE BADGE: Floating in between */}
      <motion.div
        {...floatAnim(1.2, 5.0)}
        className="absolute left-[38%] top-[40%] bg-navy text-white p-3.5 rounded-2xl shadow-hover border border-slate-800 z-30"
        whileHover={{ scale: 1.1, rotate: 5 }}
      >
        <Code className="w-6 h-6 text-primary" strokeWidth={2.5} />
      </motion.div>

      {/* RIGHT CARD: Main Statistics & Dashboard Screen */}
      <motion.div
        {...floatAnim(0, 6.5)}
        className="absolute right-4 top-[8%] w-[330px] bg-white border border-border rounded-card p-5 shadow-hover z-20"
      >
        {/* Header Mockup */}
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-border">
          <div className="flex items-center space-x-1.5 bg-slate-50 border border-border rounded-lg px-2.5 py-1 w-[150px]">
            <Search className="w-3.5 h-3.5 text-slate-400" />
            <span className="text-[10px] text-slate-400 font-sans">Search...</span>
          </div>
          <div className="flex items-center space-x-1 text-slate-400 border border-border rounded-lg px-2 py-1 text-[10px] font-semibold bg-white cursor-pointer hover:bg-slate-50 transition-colors">
            <span>This month</span>
            <ChevronDown className="w-3 h-3" />
          </div>
        </div>

        {/* Total Users and Donut Chart Side-by-Side */}
        <div className="grid grid-cols-12 gap-2 mb-6">
          <div className="col-span-7 space-y-1">
            <span className="text-[11px] font-sans font-semibold text-slate-400 block">Total users</span>
            <div className="flex items-baseline space-x-2">
              <span className="text-2xl font-bold font-sans text-navy">23,849</span>
            </div>
            <span className="text-[10px] font-bold font-sans text-success bg-green-50 px-1.5 py-0.5 rounded-full inline-flex items-center">
              +16.2%
            </span>
          </div>

          <div className="col-span-5 flex items-center justify-center relative">
            {/* SVG Circle Progress */}
            <svg className="w-16 h-16 transform -rotate-90">
              <circle
                cx="32"
                cy="32"
                r="24"
                stroke="#F1F5F9"
                strokeWidth="6"
                fill="transparent"
              />
              <motion.circle
                cx="32"
                cy="32"
                r="24"
                stroke="#2563EB"
                strokeWidth="6"
                fill="transparent"
                strokeDasharray={2 * Math.PI * 24}
                initial={{ strokeDashoffset: 2 * Math.PI * 24 }}
                animate={{ strokeDashoffset: 2 * Math.PI * 24 * (1 - 0.72) }}
                transition={{ duration: 1.5, delay: 0.3 }}
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="font-sans font-bold text-xs text-navy">72%</span>
            </div>
          </div>
        </div>

        {/* Bottom Bar Chart inside Statistics Card */}
        <div className="space-y-3">
          <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 font-sans">
            <span>MON</span>
            <span>TUE</span>
            <span>WED</span>
            <span>THU</span>
            <span>FRI</span>
            <span>SAT</span>
            <span>SUN</span>
          </div>
          <div className="flex items-end justify-between h-16 px-1">
            {[40, 60, 45, 80, 55, 95, 70].map((height, i) => (
              <div key={i} className="w-2.5 bg-slate-100 rounded-full h-full flex items-end">
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                  className="w-full bg-primary rounded-full"
                />
              </div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* FLOATING CARD 1 (Bottom Leftish / Center): Projects Sparkline Card */}
      <motion.div
        {...floatAnim(0.8, 6.0)}
        className="absolute left-[38%] bottom-[5%] w-[130px] bg-white border border-border rounded-card p-3.5 shadow-soft z-20"
      >
        <div className="text-[10px] font-sans font-semibold text-slate-400 mb-1">Projects</div>
        <div className="text-base font-bold font-sans text-navy mb-2">128</div>
        <div className="h-6">
          <svg className="w-full h-full" viewBox="0 0 100 30">
            <motion.path
              d="M 0,20 Q 25,5 50,20 T 100,10"
              fill="none"
              stroke="#2563EB"
              strokeWidth="2"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 1.2, delay: 0.6 }}
            />
          </svg>
        </div>
      </motion.div>

      {/* FLOATING CARD 2 (Bottom Right): Task Progress Card */}
      <motion.div
        {...floatAnim(0.3, 5.8)}
        className="absolute right-8 bottom-[10%] w-[170px] bg-navy text-white border border-slate-800 rounded-card p-4 shadow-hover z-30"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] font-semibold text-slate-400 font-sans">Task Progress</span>
          <span className="text-[10px] font-bold font-sans text-primary">76%</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2.5 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "76%" }}
            transition={{ duration: 1.2, delay: 0.8 }}
            className="bg-primary h-full rounded-full"
          />
        </div>
      </motion.div>

    </div>
  );
}
