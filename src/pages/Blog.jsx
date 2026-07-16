import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Calendar, Clock, X, ArrowLeft, ArrowRight, User, Share2 } from 'lucide-react';
import Badge from '../components/ui/Badge';
import Card from '../components/ui/Card';
import Button from '../components/ui/Button';

export default function Blog() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedArticle, setSelectedArticle] = useState(null);

  const categories = ['All', 'Engineering', 'UI/UX Design', 'Cloud / DevOps', 'Agency News'];

  const articles = [
    {
      id: 'react-compiler',
      title: 'Deep Dive: Understanding the Next-Gen React Compiler',
      category: 'Engineering',
      excerpt: 'React 19 introduces automatic memoization. Learn how the new compiler eliminates the need for useMemo and useCallback hooks.',
      date: 'July 12, 2026',
      readTime: '6 min read',
      author: 'Sarah Chen (CTO)',
      gradient: 'from-blue-600 to-indigo-700',
      content: `
### The Era of Manual Optimization is Ending
For years, React developers have spent countless hours debugging rendering bottlenecks and manually wrapping components in \`React.memo\`, \`useMemo\`, and \`useCallback\`. While these optimization hooks are powerful, they require high overhead, clutter the codebase, and are extremely easy to implement incorrectly.

The new React Compiler completely changes this dynamic by automating component optimization at the compilation stage.

---

### How the React Compiler Works Under the Hood
Instead of relying on developer annotations, the compiler parses your code, builds an Abstract Syntax Tree (AST), and analyzes dependency flows. It detects which values change and when, injecting caching structures into the output build code. 

1. **Semantic Analysis**: The compiler detects and respects local state dependencies.
2. **Auto-memoization**: Every component render and callback hook is cached automatically.
3. **Strict Validation**: The compiler warns you if your components violate React's rule of purity (such as mutating props or state during render).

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

### Key Takeaways for Teams
By removing the manual optimization burden, developers can write cleaner code while achieving production-ready performance out of the box. 

* **Smaller Codebases**: Zero clutter from useMemo wrapper structures.
* **Safer Renders**: Reduced chance of introducing infinite loops due to missing dependencies.
* **Fast Uptime**: Automatic optimization improves load speeds and reduces processing bottlenecks.
      `
    },
    {
      id: 'design-tokens',
      title: 'Scaling UI Products with Figma Design System Tokens',
      category: 'UI/UX Design',
      excerpt: 'How syncing Figma variables to Tailwind config streamlines frontend developer workflows and reduces visual QA time.',
      date: 'June 28, 2026',
      readTime: '5 min read',
      author: 'Marcus Brody (Head of UI/UX)',
      gradient: 'from-rose-500 to-orange-600',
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

---

### The Result: Single Source of Truth
With design tokens in place, any visual change in Figma updates the code instantly upon build, removing margin of error and visual QA delays.
      `
    },
    {
      id: 'terraform-best',
      title: 'Infrastructure as Code: Terraform Best Practices for AWS',
      category: 'Cloud / DevOps',
      excerpt: 'Avoid staging drifts. Learn how to configure locked remote states, module configurations, and auto-scaling security rules.',
      date: 'May 14, 2026',
      readTime: '8 min read',
      author: 'Jessica Vance (Cloud Lead)',
      gradient: 'from-violet-600 to-fuchsia-700',
      content: `
### Staging Drift: The Silent Killer of DevOps
When managing complex multi-region setups, developers often make hotfixes directly in the cloud console. While this fixes short-term outages, it introduces staging drift, meaning your Terraform code no longer matches your running infrastructure. When you next run \`terraform apply\`, the configuration may override your hotfix and cause downtime.

Here are the protocols we use to maintain healthy, stable infrastructure.

---

### Core Best Practices for Terraform

#### 1. Always Lock Remote States
Never store your \`terraform.tfstate\` file locally. If two developers run an apply command simultaneously, state corruption can occur. Store states securely in an AWS S3 bucket with versioning enabled, and lock them utilizing a DynamoDB table.

#### 2. Keep Modules Small and Focused
Avoid building a single massive \`main.tf\` file containing your VPC, databases, and container clusters. Break infrastructure into small, reusable modules:
* **Networking Module**: Handles VPC, subnets, and routing.
* **Database Module**: Provisions RDS and security configurations.
* **Compute Module**: Manages autoscaling Kubernetes nodes.

#### 3. Standardize tagging
Ensure every provisioned server has standard metadata tags (e.g. \`Environment\`, \`Project\`, \`Owner\`). This makes cloud cost analysis and resource tracing trivial.
      `
    },
    {
      id: 'agency-metrics',
      title: 'Infinity Technologies Named Top Development Agency of 2026',
      category: 'Agency News',
      excerpt: 'We are honored to be named a leading custom software development agency. Read our letter of appreciation and vision for the future.',
      date: 'April 02, 2026',
      readTime: '3 min read',
      author: 'Nithyanandan K (CEO)',
      gradient: 'from-emerald-500 to-teal-600',
      content: `
### A Letter of Appreciation from our Founder
We are thrilled to announce that Infinity Technologies has been recognized as a top custom software development agency in the 2026 Industry Reviews. 

First and foremost, I want to thank our engineering and design teams. Their technical rigor, commercial mindset, and commitment to clean codebases are the reasons we stand here today. 

Second, we are immensely grateful to our clients. Thank you for trusting us with your core digital platforms and architectural backbones.

---

### Our Vision for the Future
As we head into the second half of 2026, we are expanding our focus in two key areas:
1. **Local Agentic AI Operations**: Helping enterprises run local LLMs and agent pipelines securely in-house to automate complex customer support and backend workflows.
2. **Serverless Infrastructure Auditing**: Continuous auditing suites to automatically detect cloud resource wastage and optimize container clusters.

Thank you for being part of our journey!
      `
    }
  ];

  // Filtering and Searching
  const filteredArticles = articles.filter(article => {
    const matchesCategory = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-20 pb-24 bg-background min-h-screen">
      
      {/* Title & Introduction */}
      <section className="max-w-4xl mx-auto px-6 pt-6 pb-16 md:pt-10 md:pb-20 text-center space-y-6">
        <Badge variant="primary">Our Blog</Badge>
        <h1 className="text-4xl md:text-5xl font-extrabold text-navy leading-tight">
          Tech insights, engineering specs, & agency updates
        </h1>
        <p className="text-body text-base md:text-lg font-sans max-w-2xl mx-auto leading-relaxed">
          Written by engineers, for product creators. Read about the methodologies, architectures, and design tokens driving modern software.
        </p>
      </section>

      {/* Search & Category Filter */}
      <section className="max-w-7xl mx-auto px-6 mb-12 space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {/* Search bar */}
          <div className="md:col-span-4 relative flex items-center">
            <Search className="w-5 h-5 text-slate-400 absolute left-4" />
            <input
              type="text"
              placeholder="Search articles..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white border border-border rounded-button py-3 pl-12 pr-4 text-sm font-sans focus:outline-none focus:border-primary transition-colors text-navy shadow-sm"
            />
          </div>

          {/* Category Filter */}
          <div className="md:col-span-8 flex flex-wrap gap-2 md:justify-end items-center">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full font-sans font-bold text-xs uppercase tracking-wider transition-all duration-200 ${
                  selectedCategory === cat
                    ? 'bg-primary text-white shadow-soft'
                    : 'bg-white border border-border text-body hover:border-slate-300 hover:text-navy'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Article Grid */}
      <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-8">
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
                className="flex flex-col h-full overflow-hidden p-0 md:p-0"
                hoverScale={true}
              >
                {/* Visual Header */}
                <div className={`w-full h-44 bg-gradient-to-tr ${article.gradient} relative flex items-center justify-center p-6 text-white`}>
                  <div className="absolute inset-0 bg-black/10" />
                  <span className="z-10 bg-white/20 text-white text-[10px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wider backdrop-blur-sm">
                    {article.category}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-6 md:p-8 space-y-4 flex-grow flex flex-col justify-between">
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

                    <h2 className="text-xl font-bold text-navy hover:text-primary transition-colors leading-tight">
                      {article.title}
                    </h2>

                    <p className="text-body font-sans text-sm leading-relaxed">
                      {article.excerpt}
                    </p>
                  </div>

                  {/* Footer metadata */}
                  <div className="flex items-center justify-between pt-4 border-t border-border mt-4">
                    <span className="text-xs font-semibold text-navy font-sans">
                      By {article.author}
                    </span>
                    <span className="text-primary font-bold text-xs flex items-center hover:underline cursor-pointer">
                      Read article <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </span>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>
      </section>

      {/* No articles state */}
      {filteredArticles.length === 0 && (
        <div className="text-center py-20 font-sans text-slate-400 max-w-sm mx-auto">
          No articles match your search parameters. Please try a different query.
        </div>
      )}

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
              <div className={`p-6 border-b border-border flex items-center justify-between flex-shrink-0 bg-slate-50`}>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="flex items-center space-x-1.5 text-xs text-body hover:text-navy transition-colors font-sans font-bold focus:outline-none"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back to blog</span>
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
                  <Badge variant="primary">{selectedArticle.category}</Badge>
                  <h1 className="text-2xl md:text-4xl font-extrabold text-navy leading-tight">
                    {selectedArticle.title}
                  </h1>
                  <div className="flex flex-wrap items-center gap-4 text-xs font-sans text-slate-400 font-semibold border-b border-border pb-4">
                    <div className="flex items-center space-x-1">
                      <User className="w-3.5 h-3.5" />
                      <span>{selectedArticle.author}</span>
                    </div>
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

                {/* Article Markdown Content Renderer (Simulation) */}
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
                      const codeLines = trimmed.replace(/```(javascript)?/, '').replace(/```/g, '').trim();
                      return (
                        <pre key={index} className="bg-slate-900 text-slate-100 p-4 rounded-xl font-mono text-xs overflow-x-auto">
                          <code>{codeLines}</code>
                        </pre>
                      );
                    }

                    // Bullet List
                    if (trimmed.startsWith('* ') || trimmed.startsWith('- ') || trimmed.startsWith('1. ')) {
                      const items = trimmed.split('\n');
                      return (
                        <ul key={index} className="list-disc list-inside pl-4 space-y-2">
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

              {/* Footer CTA */}
              <div className="border-t border-border p-6 flex items-center justify-between bg-slate-50 flex-shrink-0">
                <span className="text-xs text-slate-400 font-sans font-semibold">
                  Share this article:
                </span>
                <div className="flex space-x-3">
                  <Button variant="secondary" className="px-4 py-2 text-xs" icon={Share2}>
                    Copy link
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
