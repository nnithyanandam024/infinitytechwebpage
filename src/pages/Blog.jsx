import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Search, Calendar, Clock, X, ArrowLeft, ArrowRight, User, Share2, 
  Sparkles, ThumbsUp, Bookmark, Mail, CheckCircle2, TrendingUp, Filter, MessageSquare
} from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);
  const [likes, setLikes] = useState({});
  const [bookmarked, setBookmarked] = useState({});
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [copied, setCopied] = useState(false);

  const categories = ['All', 'Engineering', 'UI/UX Design', 'Cloud / DevOps', 'AI & ML', 'Agency News'];

  const articles = [
    {
      id: 'react-compiler',
      featured: true,
      title: 'Deep Dive: Understanding the Next-Gen React Compiler in Production',
      category: 'Engineering',
      tags: ['React 19', 'Performance', 'Compiler'],
      excerpt: 'React 19 introduces automatic memoization. Learn how the new compiler eliminates the need for useMemo and useCallback hooks while boosting rendering benchmarks by 40%.',
      date: 'July 24, 2026',
      readTime: '6 min read',
      author: 'Suganth G',
      role: 'Lead Developer',
      authorAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      gradient: 'from-blue-600 via-indigo-600 to-purple-700',
      content: `
### The Era of Manual Memoization is Ending
For years, React developers have spent countless hours debugging rendering bottlenecks and manually wrapping components in \`React.memo\`, \`useMemo\`, and \`useCallback\`. While these optimization hooks are powerful, they require high overhead, clutter the codebase, and are extremely easy to implement incorrectly.

The new React Compiler completely changes this dynamic by automating component optimization at the compilation stage.

---

### How the React Compiler Works Under the Hood
Instead of relying on developer annotations, the compiler parses your code, builds an Abstract Syntax Tree (AST), and analyzes dependency flows. It detects which values change and when, injecting caching structures into the output build code. 

1. **Semantic Analysis**: The compiler detects and respects local state dependencies.
2. **Auto-memoization**: Every component render and callback hook is cached automatically.
3. **Strict Validation**: The compiler warns you if your components violate React's rule of purity.

\`\`\`javascript
// BEFORE COMPILER (Manual Memoization)
const ChartComponent = React.memo(({ data }) => {
  const processedData = useMemo(() => processData(data), [data]);
  return <canvas data={processedData} />;
});

// AFTER COMPILER (Plain JS)
const ChartComponent = ({ data }) => {
  const processedData = processData(data); // Memoized automatically!
  return <canvas data={processedData} />;
};
\`\`\`

---

### Key Takeaways for Development Teams
By removing the manual optimization burden, developers can write cleaner code while achieving production-ready performance out of the box. 

* **Smaller Codebases**: Zero clutter from useMemo wrapper structures.
* **Safer Renders**: Reduced chance of introducing infinite loops due to missing dependencies.
* **Fast Uptime**: Automatic optimization improves load speeds and reduces processing bottlenecks.
      `
    },
    {
      id: 'ai-agents-llm',
      featured: false,
      title: 'Building Autonomous AI Coding Agents with Model-Context Protocol',
      category: 'AI & ML',
      tags: ['AI Agents', 'MCP', 'LLM Infrastructure'],
      excerpt: 'Architecting scalable serverless tooling and context providers for AI assistants using the open Model Context Protocol (MCP).',
      date: 'July 18, 2026',
      readTime: '7 min read',
      author: 'Nithyanandam N',
      role: 'Tech Lead & Founder',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      gradient: 'from-violet-600 via-purple-600 to-pink-600',
      content: `
### The Shift from Static Prompts to Dynamic Agent Workflows
Traditional AI LLM interactions relied on static single-prompt exchanges. Modern software architecture demands context-aware autonomous agents capable of inspecting local file structures, running test suites, and executing refactoring tools autonomously.

---

### Integrating MCP Servers for Clean Abstractions
The Model Context Protocol (MCP) establishes a standardized interface between LLM client applications and external tools:

1. **Eager & Lazy Resource Loading**: Exposing schemas only when relevant tool capabilities are required.
2. **Transactional State Guards**: Ensuring destructive code edits require explicit user confirmation.
3. **Background Execution Queues**: Running complex automated build workflows in async background tasks.

\`\`\`json
{
  "serverName": "StitchMCP",
  "capabilities": ["create_project", "generate_screen_from_text"],
  "transport": "stdio"
}
\`\`\`

By decoupling LLM reasoning from tool execution, engineering teams build highly secure, deterministic AI workflows.
      `
    },
    {
      id: 'design-tokens',
      featured: false,
      title: 'Scaling UI Products with Figma Design System Tokens',
      category: 'UI/UX Design',
      tags: ['Figma', 'Tailwind CSS', 'Design Tokens'],
      excerpt: 'How syncing Figma variables to Tailwind config streamlines frontend developer workflows and reduces visual QA time to zero.',
      date: 'June 28, 2026',
      readTime: '5 min read',
      author: 'Mithun R S',
      role: 'Full Stack Developer',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=120&q=80',
      gradient: 'from-rose-500 via-orange-500 to-amber-600',
      content: `
### The Gap Between Design and Engineering
One of the most persistent bottlenecks in software development is the translation of visual assets into production CSS code. Designers adjust border radii or spacing, and developers must manually inspect elements and update spacing tokens in code. This lag leads to styling drift and endless visual QA sessions.

We solve this bottleneck by using automated Design Tokens.

---

### Setting up a Token Pipeline
A design token is a platform-agnostic key-value pair that represents a visual property (such as \`#2563EB\` for primary color, or \`16px\` for card border radius). 

1. **Figma Variables**: Designers declare color schemes, typography scales, and shadows in Figma's native variables panel.
2. **Export to JSON**: A Figma plugin exports these values into a standard W3C Design Token JSON format.
3. **Automated Sync**: A GitHub Action catches the JSON change, runs a build step to output Tailwind variables, and opens a Pull Request automatically.
      `
    },
    {
      id: 'terraform-best',
      featured: false,
      title: 'Infrastructure as Code: Terraform Best Practices for AWS & Vercel',
      category: 'Cloud / DevOps',
      tags: ['AWS', 'Terraform', 'DevOps'],
      excerpt: 'Avoid staging drifts. Learn how to configure locked remote states, modular configurations, and auto-scaling security rules.',
      date: 'May 14, 2026',
      readTime: '8 min read',
      author: 'Sabareesh S S',
      role: 'Backend & Cloud Dev',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=120&q=80',
      gradient: 'from-emerald-600 via-teal-600 to-cyan-700',
      content: `
### Staging Drift: The Silent Killer of DevOps
When managing complex multi-region setups, developers often make hotfixes directly in the cloud console. While this fixes short-term outages, it introduces staging drift, meaning your Terraform code no longer matches your running infrastructure. When you next run \`terraform apply\`, the configuration may override your hotfix and cause downtime.

Here are the protocols we use to maintain healthy, stable infrastructure.

---

### Core Best Practices for Terraform

#### 1. Always Lock Remote States
Never store your \`terraform.tfstate\` file locally. Store states securely in an AWS S3 bucket with versioning enabled, and lock them utilizing a DynamoDB table.

#### 2. Keep Modules Small and Focused
Avoid building a single massive \`main.tf\` file containing your VPC, databases, and container clusters. Break infrastructure into small, reusable modules:
* **Networking Module**: Handles VPC, subnets, and routing.
* **Database Module**: Provisions RDS and security configurations.
* **Compute Module**: Manages autoscaling Kubernetes nodes.
      `
    },
    {
      id: 'agency-metrics',
      featured: false,
      title: 'Introducing Infinity Technologies: A Modern Engineering Agency',
      category: 'Agency News',
      tags: ['Agency Launch', 'Engineering', 'Company'],
      excerpt: 'We are thrilled to announce the official launch of Infinity Technologies. Read about our vision, core principles, and expert developer team.',
      date: 'April 02, 2026',
      readTime: '3 min read',
      author: 'Nithyanandam N',
      role: 'Tech Lead & Founder',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=120&q=80',
      gradient: 'from-cyan-600 via-blue-600 to-indigo-800',
      content: `
### A Message from Our Core Team
We are thrilled to announce the official launch of Infinity Technologies as a fresh, modern software engineering agency founded by Suganth G, Mithun R S, Sabareesh S S, Nithyanandam N, and Kavin S.

Our team brings deep expertise across modern frontend ecosystems, robust backend microservices, cloud DevOps, and AI integrations. We established Infinity Technologies to deliver high-performance software with zero latency and clean code architecture.

---

### Our Vision & Core Principles
As a nimble team of 5 expert developers, we operate with maximum transparency and speed:
1. **Direct Developer Communication**: Speak directly with the developers writing your code.
2. **Bleeding-Edge Tech Stack**: Building with React 19, Vite, Tailwind, Node.js, and Serverless Cloud.
3. **Uncompromising Technical Rigor**: Automated testing, strict design tokens, and sub-100ms API benchmarks.
      `
    },
    {
      id: 'ui-accessibility',
      featured: false,
      title: 'Modern Web Accessibility: Building Inclusive & WCAG Compliant UIs',
      category: 'UI/UX Design',
      tags: ['Accessibility', 'React 19', 'WCAG'],
      excerpt: 'Learn key techniques for building fully accessible ARIA patterns, keyboard navigation flows, and color contrast compliance in modern React.',
      date: 'July 26, 2026',
      readTime: '4 min read',
      author: 'Kavin S',
      role: 'Software & UI Engineer',
      authorAvatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&w=120&q=80',
      gradient: 'from-teal-500 via-emerald-600 to-green-700',
      content: `
### Why Accessibility Matters for Modern Applications
Building for accessibility (a11y) is no longer an afterthought—it is a core software engineering requirement. WCAG 2.1 AA compliance ensures your application is usable by everyone, including people relying on screen readers and keyboard navigation.

---

### Key Accessibility Standards We Implement
1. **Semantic HTML First**: Prefer native HTML elements (\`<button>\`, \`<nav>\`, \`<main>\`) over arbitrary \`<div>\` tags with click handlers.
2. **Focus Rings & Trapping**: Ensure interactive modals lock and manage keyboard focus correctly using focus traps.
3. **Color Contrast Ratios**: Guarantee a minimum contrast ratio of 4.5:1 for body text against backgrounds.

\`\`\`javascript
// Accessible Button Pattern with Keyboard Support
<button
  type="button"
  aria-label="Submit Form"
  className="focus:ring-2 focus:ring-primary focus:outline-none"
>
  Submit
</button>
\`\`\`
      `
    }
  ];

  // Featured article is the first featured or first element
  const featuredArticle = articles.find(a => a.featured) || articles[0];

  // Filtering and Searching
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          article.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const handleLike = (id, e) => {
    e.stopPropagation();
    setLikes(prev => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  };

  const handleBookmark = (id, e) => {
    e.stopPropagation();
    setBookmarked(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="pt-20 pb-24 bg-background min-h-screen">
      
      {/* Title & Header Section */}
      <section className="max-w-5xl mx-auto px-6 pt-6 pb-12 text-center space-y-6">
        <Badge variant="primary" icon={Sparkles}>Engineering Blog & Insights</Badge>
        <h1 className="text-4xl md:text-6xl font-extrabold text-navy leading-tight tracking-tight">
          Articles on modern web, cloud architecture & AI systems
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          Written directly by our lead developers. In-depth technical guides, design tokens, performance benchmarks, and software engineering methodologies.
        </p>
      </section>

      {/* Featured Banner Article (Shown when no search/category filter applied) */}
      {selectedCategory === 'All' && !searchQuery && (
        <section className="max-w-7xl mx-auto px-6 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card
              onClick={() => setSelectedArticle(featuredArticle)}
              className="p-0 overflow-hidden bg-white border border-border shadow-hover grid grid-cols-1 lg:grid-cols-12 items-stretch group cursor-pointer"
              hoverScale={false}
            >
              {/* Visual Gradient Banner */}
              <div className={`lg:col-span-6 bg-gradient-to-tr ${featuredArticle.gradient} p-8 md:p-12 text-white relative flex flex-col justify-between min-h-[320px]`}>
                <div className="flex items-center justify-between z-10">
                  <span className="bg-white/20 backdrop-blur-md text-white text-xs font-extrabold uppercase px-3 py-1 rounded-full tracking-wider border border-white/20 flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5" /> Featured Story
                  </span>
                  <span className="text-xs font-mono text-white/80">{featuredArticle.readTime}</span>
                </div>
                <div className="z-10 space-y-3 mt-12">
                  <div className="flex flex-wrap gap-2">
                    {featuredArticle.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-bold uppercase tracking-wider bg-black/20 text-white px-2.5 py-0.5 rounded-md backdrop-blur-sm">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-white leading-tight group-hover:underline">
                    {featuredArticle.title}
                  </h2>
                </div>
                <div className="absolute inset-0 bg-black/10 pointer-events-none" />
              </div>

              {/* Text Description & Metadata */}
              <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between space-y-6">
                <p className="text-body font-sans text-base leading-relaxed">
                  {featuredArticle.excerpt}
                </p>

                <div className="space-y-6 border-t border-border pt-6">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center font-bold text-primary font-sans text-sm">
                        {featuredArticle.author.charAt(0)}
                      </div>
                      <div>
                        <div className="text-sm font-bold text-navy font-sans">{featuredArticle.author}</div>
                        <div className="text-xs text-slate-400 font-sans">{featuredArticle.role}</div>
                      </div>
                    </div>
                    <div className="text-xs text-slate-400 font-sans flex items-center space-x-1">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{featuredArticle.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-primary font-bold text-sm flex items-center group-hover:translate-x-1 transition-transform">
                      Read full story <ArrowRight className="w-4 h-4 ml-1.5" />
                    </span>
                    <button
                      onClick={(e) => handleBookmark(featuredArticle.id, e)}
                      className={`p-2 rounded-full border transition-colors ${
                        bookmarked[featuredArticle.id] ? 'bg-primary-tint border-primary text-primary' : 'border-border text-slate-400 hover:text-navy'
                      }`}
                    >
                      <Bookmark className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>

            </Card>
          </motion.div>
        </section>
      )}

      {/* Controls Header: Search & Category Tabs */}
      <section className="max-w-7xl mx-auto px-6 mb-12 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-white border border-border p-4 rounded-card shadow-soft">
          
          {/* Search bar */}
          <div className="relative flex items-center w-full lg:max-w-md">
            <Search className="w-4 h-4 text-slate-400 absolute left-4" />
            <input
              type="text"
              placeholder="Search by topic, keyword, or title..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border border-border rounded-button py-2.5 pl-11 pr-8 text-sm font-sans focus:outline-none focus:bg-white focus:border-primary transition-colors text-navy"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 text-slate-400 hover:text-navy">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2 items-center">
            {categories.map(cat => {
              const count = cat === 'All' ? articles.length : articles.filter(a => a.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 flex items-center gap-1.5 ${
                    selectedCategory === cat
                      ? 'bg-primary text-white shadow-soft'
                      : 'bg-slate-50 border border-border text-slate-600 hover:border-slate-300 hover:text-navy'
                  }`}
                >
                  <span>{cat}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    selectedCategory === cat ? 'bg-white/20 text-white' : 'bg-slate-200 text-slate-700'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>

        </div>
      </section>

      {/* Article Cards Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredArticles.map((article) => (
            <motion.div
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.3 }}
              key={article.id}
            >
              <Card
                onClick={() => setSelectedArticle(article)}
                className="flex flex-col h-full overflow-hidden p-0 md:p-0 bg-white border border-border shadow-soft hover:shadow-hover transition-all group"
                hoverScale={true}
              >
                {/* Visual Header */}
                <div className={`w-full h-48 bg-gradient-to-tr ${article.gradient} relative flex flex-col justify-between p-6 text-white overflow-hidden`}>
                  <div className="flex items-center justify-between z-10">
                    <span className="bg-white/20 backdrop-blur-md text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      {article.category}
                    </span>
                    <button
                      onClick={(e) => handleBookmark(article.id, e)}
                      className={`p-1.5 rounded-full backdrop-blur-md transition-colors ${
                        bookmarked[article.id] ? 'bg-white text-primary' : 'bg-black/20 text-white hover:bg-black/40'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  
                  <div className="z-10 flex flex-wrap gap-1.5">
                    {article.tags.map(tag => (
                      <span key={tag} className="text-[9px] font-semibold bg-black/25 text-white px-2 py-0.5 rounded backdrop-blur-xs">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="absolute inset-0 bg-black/10 pointer-events-none" />
                </div>

                {/* Card Content */}
                <div className="p-6 space-y-4 flex-grow flex flex-col justify-between">
                  <div className="space-y-3">
                    <div className="flex items-center space-x-3 text-xs text-slate-400 font-sans font-semibold">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{article.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{article.readTime}</span>
                      </div>
                    </div>

                    <h2 className="text-lg font-bold text-navy group-hover:text-primary transition-colors leading-snug">
                      {article.title}
                    </h2>

                    <p className="text-body font-sans text-xs leading-relaxed line-clamp-3">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Footer metadata */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
                    <div className="flex items-center space-x-2">
                      <div className="w-6 h-6 rounded-full bg-primary/10 text-primary font-bold font-sans text-[10px] flex items-center justify-center">
                        {article.author.charAt(0)}
                      </div>
                      <span className="text-xs font-semibold text-navy font-sans">
                        {article.author}
                      </span>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={(e) => handleLike(article.id, e)}
                        className="flex items-center space-x-1 text-xs text-slate-400 hover:text-primary transition-colors"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{likes[article.id] || 12}</span>
                      </button>
                      <span className="text-primary font-bold text-xs flex items-center group-hover:translate-x-0.5 transition-transform">
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* Empty State */}
      {filteredArticles.length === 0 && (
        <div className="text-center py-20 font-sans text-slate-400 max-w-sm mx-auto space-y-3">
          <Filter className="w-8 h-8 text-slate-300 mx-auto" />
          <p className="text-sm font-semibold text-navy">No articles found</p>
          <p className="text-xs">No matching articles for "{searchQuery}". Try clearing filters or searching another keyword.</p>
          <Button onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }} variant="secondary" className="px-4 py-2 text-xs mt-2">
            Reset Filters
          </Button>
        </div>
      )}

      {/* Newsletter Subscription Box */}
      <section className="max-w-7xl mx-auto px-6 mt-20">
        <div className="bg-navy text-white rounded-card p-8 md:p-12 relative overflow-hidden shadow-hover grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4 relative z-10">
            <Badge variant="primary" icon={Mail}>Engineering Newsletter</Badge>
            <h3 className="text-2xl md:text-3xl font-extrabold text-white leading-tight">
              Get technical breakdowns delivered to your inbox
            </h3>
            <p className="text-slate-300 font-sans text-sm md:text-base leading-relaxed">
              No spam. Just high-value engineering architecture, performance benchmarks, and design tokens once a month.
            </p>
          </div>

          <div className="lg:col-span-5 relative z-10">
            {!subscribed ? (
              <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  required
                  placeholder="Enter your work email..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-button py-3 px-4 text-sm font-sans text-white focus:outline-none focus:border-primary placeholder-slate-400"
                />
                <Button type="submit" variant="primary" className="px-6 py-3 text-xs flex-shrink-0">
                  Subscribe
                </Button>
              </form>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-green-500/10 border border-green-500/30 text-green-400 p-4 rounded-xl flex items-center space-x-3 text-sm font-sans"
              >
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 text-green-400" />
                <span>Thank you for subscribing! Check your inbox soon for engineering updates.</span>
              </motion.div>
            )}
          </div>

          <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
        </div>
      </section>

      {/* Article Detail Overlay Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: "spring", duration: 0.5 }}
              className="bg-white border border-border w-full max-w-3xl rounded-card overflow-hidden shadow-hover relative z-10 max-h-[90vh] flex flex-col"
            >
              
              {/* Back Button / Title Header */}
              <div className="p-5 border-b border-border flex items-center justify-between flex-shrink-0 bg-slate-50">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="flex items-center space-x-1.5 text-xs text-body hover:text-navy transition-colors font-sans font-bold focus:outline-none"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to all articles</span>
                </button>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="text-slate-400 hover:text-navy transition-colors focus:outline-none"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Scrollable Article Body */}
              <div className="overflow-y-auto p-6 md:p-10 space-y-6">
                
                {/* Header Metadata */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-2">
                    <Badge variant="primary">{selectedArticle.category}</Badge>
                    {selectedArticle.tags.map(t => (
                      <span key={t} className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded font-sans">
                        #{t}
                      </span>
                    ))}
                  </div>

                  <h1 className="text-2xl md:text-4xl font-extrabold text-navy leading-tight">
                    {selectedArticle.title}
                  </h1>

                  <div className="flex flex-wrap items-center justify-between gap-4 text-xs font-sans text-slate-400 border-b border-border pb-4 pt-2">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center font-sans text-xs">
                        {selectedArticle.author.charAt(0)}
                      </div>
                      <div>
                        <div className="text-navy font-bold">{selectedArticle.author}</div>
                        <div className="text-[10px] text-slate-400">{selectedArticle.role}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>{selectedArticle.date}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-3.5 h-3.5" />
                        <span>{selectedArticle.readTime}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Article Markdown Content Renderer */}
                <div className="prose prose-slate max-w-none text-body font-sans text-sm md:text-base leading-relaxed space-y-6">
                  {selectedArticle.content.split('\n\n').map((paragraph, index) => {
                    const trimmed = paragraph.trim();
                    if (!trimmed) return null;

                    // Heading 3
                    if (trimmed.startsWith('### ')) {
                      return (
                        <h3 key={index} className="text-lg md:text-xl font-bold text-navy pt-4">
                          {trimmed.replace('### ', '')}
                        </h3>
                      );
                    }

                    // Heading 4
                    if (trimmed.startsWith('#### ')) {
                      return (
                        <h4 key={index} className="text-base md:text-lg font-bold text-navy pt-2">
                          {trimmed.replace('#### ', '')}
                        </h4>
                      );
                    }

                    // Code Block
                    if (trimmed.startsWith('```')) {
                      const codeLines = trimmed.replace(/```(javascript|json)?/, '').replace(/```/g, '').trim();
                      return (
                        <pre key={index} className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-xs overflow-x-auto border border-slate-800 shadow-inner">
                          <code>{codeLines}</code>
                        </pre>
                      );
                    }

                    // Bullet List
                    if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.startsWith('1. ')) {
                      const items = trimmed.split('\n');
                      return (
                        <ul key={index} className="list-disc list-inside pl-4 space-y-2 text-sm text-body">
                          {items.map((item, idx) => (
                            <li key={idx}>
                              {item.replace(/^\* |^- |^\d+\. /, '')}
                            </li>
                          ))}
                        </ul>
                      );
                    }

                    // Horizontal Rule
                    if (trimmed === '---') {
                      return <hr key={index} className="border-border" />;
                    }

                    // Regular Paragraph
                    return (
                      <p key={index}>
                        {trimmed}
                      </p>
                    );
                  })}
                </div>

              </div>

              {/* Footer Actions */}
              <div className="border-t border-border p-5 flex flex-col sm:flex-row items-center justify-between bg-slate-50 gap-4 flex-shrink-0">
                <div className="flex items-center space-x-3 text-xs text-slate-600 font-sans">
                  <button
                    onClick={(e) => handleLike(selectedArticle.id, e)}
                    className="flex items-center space-x-1.5 px-3 py-1.5 rounded-lg border border-border bg-white text-navy font-bold hover:border-primary transition-colors"
                  >
                    <ThumbsUp className="w-3.5 h-3.5 text-primary" />
                    <span>{likes[selectedArticle.id] || 12} Likes</span>
                  </button>
                </div>
                <div className="flex space-x-3">
                  <Button variant="secondary" onClick={handleCopyLink} className="px-4 py-2 text-xs" icon={Share2}>
                    {copied ? 'Link Copied!' : 'Share Article'}
                  </Button>
                  <Button variant="primary" onClick={() => setSelectedArticle(null)} className="px-4 py-2 text-xs">
                    Close Article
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
