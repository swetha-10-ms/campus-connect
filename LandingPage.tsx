import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { 
  GraduationCap, Users, Briefcase, MessageSquare, 
  CheckCircle, ArrowRight, Star, Shield, Zap, 
  Globe, Award, Heart, Sparkles, MoveRight
} from 'lucide-react';
import { ReactNode } from 'react';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-[#020617] selection:bg-blue-100 selection:text-blue-900 transition-colors duration-300 overflow-hidden">
      
      {/* Decorative Grid Background for Startup elegance */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-500/10 dark:bg-cyan-500/10 text-secondary dark:text-cyan-400 rounded-full text-xs font-bold mb-6 border border-blue-500/10 dark:border-cyan-500/10 backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Campus Networking Elevated</span>
            </div>
            
            <h1 className="text-5xl lg:text-[5.5rem] font-display font-extrabold text-slate-900 dark:text-white leading-[1.05] tracking-tight mb-6">
              Connect <br/>your <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-cyan-500">Campus.</span>
            </h1>
            
            <p className="text-lg text-slate-600 dark:text-slate-400 mb-8 max-w-lg leading-relaxed">
              Campus Connect unites students, seniors, and alumni in one high-caliber professional network. Accelerate your career, share expertise, and open doors to exclusive opportunities.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link
                to="/signup"
                className="px-8 py-4.5 bg-secondary text-white rounded-2xl font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 flex items-center justify-center gap-2 group text-base"
              >
                Join the Network
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </Link>
              <Link
                to="/discuss"
                className="px-8 py-4.5 bg-white dark:bg-slate-900 text-slate-800 dark:text-white border border-slate-200 dark:border-slate-800 rounded-2xl font-bold hover:border-secondary hover:text-secondary dark:hover:border-white transition-all flex items-center justify-center gap-2 shadow-sm text-base"
              >
                Explore Discussions
              </Link>
            </div>
            
            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map((i) => (
                  <img 
                    key={i}
                    src={`https://picsum.photos/seed/user${i}/100/100`} 
                    className="w-10 h-10 rounded-full border-2 border-[#F8FAFC] dark:border-slate-950 object-cover"
                    alt="User"
                    referrerPolicy="no-referrer"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">
                Joined by <span className="text-slate-900 dark:text-white font-extrabold">2,000+</span> students this semester
              </p>
            </div>
          </motion.div>

          {/* Right Image/Canvas Component */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative hidden lg:block"
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-secondary/10 to-cyan-500/10 rounded-full blur-3xl -z-10 animate-soft-pulse" />
            
            <div className="bg-white/80 dark:bg-slate-900/80 p-3 rounded-[32px] shadow-premium-xl border border-slate-100 dark:border-slate-800 backdrop-blur-sm overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1200&q=80"
                alt="Networking Collaboration"
                className="rounded-[24px] w-full h-[400px] object-cover shadow-inner"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Interactive floating state markers */}
            <motion.div 
              animate={{ y: [0, -6, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-premium border border-slate-100/80 dark:border-slate-700/80 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-950/45 rounded-xl flex items-center justify-center text-emerald-650 shrink-0">
                <Briefcase size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Verified Referral</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white">Google SDE Intern</p>
              </div>
            </motion.div>

            <motion.div 
              animate={{ y: [0, 6, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 0.5 }}
              className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-800 p-4 rounded-2xl shadow-premium border border-slate-100/80 dark:border-slate-700/80 flex items-center gap-3"
            >
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-950/45 rounded-xl flex items-center justify-center text-blue-600 shrink-0">
                <MessageSquare size={20} />
              </div>
              <div>
                <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Active Forum Thread</p>
                <p className="text-xs font-bold text-slate-900 dark:text-white">How to hack hardware interviews?</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trusted By / Alumni Network Showcase */}
      <section className="py-12 border-y border-slate-100 dark:border-slate-900 bg-white/40 dark:bg-slate-950/40 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-[0.2em] mb-8">
            Verified Alumni Placements at Global Giants
          </p>
          <div className="flex flex-wrap justify-center items-center gap-10 lg:gap-20 opacity-30 dark:opacity-20 transition-all duration-300">
            <CompanyLogo name="Google" />
            <CompanyLogo name="Microsoft" />
            <CompanyLogo name="Amazon" />
            <CompanyLogo name="Meta" />
            <CompanyLogo name="Apple" />
            <CompanyLogo name="Netflix" />
          </div>
        </div>
      </section>

      {/* Features Showcase Section */}
      <section className="py-24 lg:py-32 relative">
        <div className="max-w-7xl mx-auto px-6">
          <div className="max-w-2xl mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/10 text-secondary rounded-full text-xs font-bold mb-4">
              <Award className="w-3.5 h-3.5" />
              <span>Full-suite Features</span>
            </div>
            <h2 className="text-3xl lg:text-5xl font-display font-extrabold text-slate-900 dark:text-white leading-tight tracking-tight mb-4">
              All tools required for professional takeoff.
            </h2>
            <p className="text-lg text-slate-500 dark:text-slate-400">
              Stop guessing. Access direct peer instruction, structural materials, and verified opportunities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Users className="text-blue-600 dark:text-blue-400" size={24} />}
              title="Senior Discovery"
              description="Instantly locate and connect with verified peers and graduates of your college, filtered by stream or current company."
              bgGlow="from-blue-500/10 to-blue-500/0"
            />
            <FeatureCard 
              icon={<Briefcase className="text-cyan-600 dark:text-cyan-400" size={24} />}
              title="Opportunity Board"
              description="Discover jobs, internships, and dynamic referrals posted first-hand by campus alumni."
              bgGlow="from-cyan-500/10 to-cyan-500/0"
            />
            <FeatureCard 
              icon={<MessageSquare className="text-indigo-600 dark:text-indigo-400" size={24} />}
              title="Discussion Forum"
              description="Get answers to technical questions, academic synchronization requirements, or general career counseling."
              bgGlow="from-indigo-500/10 to-indigo-500/0"
            />
            <FeatureCard 
              icon={<Zap className="text-amber-500 dark:text-amber-400" size={24} />}
              title="AI Resume Analyzer"
              description="Analyze your document instantaneously using modern AI architectures to identify structural gaps and role suitability."
              bgGlow="from-amber-500/10 to-amber-500/0"
            />
            <FeatureCard 
              icon={<Shield className="text-emerald-500 dark:text-emerald-400" size={24} />}
              title="Verified Profiles Log"
              description="Every user is rigorously checked via authentic educational roll formats or email patterns, ensuring high security."
              bgGlow="from-emerald-500/10 to-emerald-500/0"
            />
            <FeatureCard 
              icon={<Globe className="text-purple-600 dark:text-purple-400" size={24} />}
              title="Global Alumni Portal"
              description="Maintained access ensures continuous mentoring long after your graduation ceremony finishes."
              bgGlow="from-purple-500/10 to-purple-500/0"
            />
          </div>
        </div>
      </section>

      {/* Modern High-contrast Stats Deck */}
      <section className="py-20 relative bg-slate-900 dark:bg-slate-950 overflow-hidden rounded-[40px] mx-6 shadow-xl">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/35 via-[#0F172A]/90 to-[#0F172A] pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">
            <StatItem value="5,000+" label="Active Students" />
            <StatItem value="1,200+" label="Alumni Members" />
            <StatItem value="800+" label="Security Milestones" />
            <StatItem value="15k+" label="Doubts Solved" />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-24 lg:py-32 bg-slate-100/50 dark:bg-slate-950/20 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-xl mx-auto mb-20">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-4">Three Steps to Takeoff</h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">We simplified peer connection. Launch your college network trajectory in minutes.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            <div className="hidden md:block absolute top-[40px] left-[15%] right-[15%] h-0.5 bg-slate-200 dark:bg-slate-800 -z-10" />
            <StepItem 
              number="01"
              title="Establish Profile"
              description="Register using your college email format and outline your interests."
            />
            <StepItem 
              number="02"
              title="Link & Engage"
              description="Participate in active forum threads and chat with verified seniors."
            />
            <StepItem 
              number="03"
              title="Fast-track Career"
              description="Get mock interviews, document reviews, and placement referrals."
            />
          </div>
        </div>
      </section>

      {/* Testimonials Deck */}
      <section className="py-24 lg:py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-display font-extrabold text-slate-900 dark:text-white mb-4">Lauded by Active Students</h2>
            <div className="flex justify-center gap-1 text-amber-450 dark:text-amber-400">
              {[1, 2, 3, 4, 5].map(i => <Star key={i} fill="currentColor" size={16} />)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <TestimonialCard 
              quote="Campus Connect helped me hook up with a Senior Software Engineer at Microsoft. The referral process was completely seamless!"
              author="Ananya Singh"
              role="3rd Year, CSE"
            />
            <TestimonialCard 
              quote="The discussion board is incredible. I had my Operating Systems concept doubts explained within 15 minutes by a specialized alumnus."
              author="Rahul Verma"
              role="2nd Year, IT"
            />
            <TestimonialCard 
              quote="As an alumnus, giving back to the institution is incredibly rewarding here. Finding qualified talent has never been easier."
              author="Karthik Raja"
              role="Software Engineer, Amazon"
            />
          </div>
        </div>
      </section>

      {/* Immersive CTA Deck */}
      <section className="py-20 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 dark:bg-slate-900 rounded-[32px] p-10 lg:p-20 text-center relative overflow-hidden border border-slate-800/80 shadow-premium-xl animate-up">
          <div className="absolute top-0 right-0 w-80 h-80 bg-gradient-to-tr from-secondary/20 to-cyan-500/20 rounded-full blur-3xl translate-x-1/3 -translate-y-1/3 animate-soft-pulse" />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl lg:text-5xl font-display font-extrabold text-white leading-tight tracking-tight">
              Ready to accelerate your network?
            </h2>
            <p className="text-base text-slate-400 max-w-lg mx-auto leading-relaxed">
              Unlock access to the leading modern peer interaction portal designed specifically for advanced campus ecosystems.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link
                to="/signup"
                className="px-8 py-4 bg-secondary hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/20"
              >
                Join for Free
              </Link>
              <Link
                to="/login"
                className="px-8 py-4 bg-transparent text-white border border-slate-750 hover:bg-slate-800 rounded-2xl font-bold transition-all"
              >
                Sign In
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 border-t border-slate-100 dark:border-slate-900 bg-white dark:bg-[#020617] relative z-10 transition-colors">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 bg-secondary rounded-lg flex items-center justify-center">
                  <GraduationCap className="text-white" size={18} />
                </div>
                <span className="text-xl font-bold font-display text-slate-905 dark:text-white">Campus<span className="text-secondary">Connect</span></span>
              </div>
              <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed">
                Empowering college cohorts through durable networking, mentoring registries, and AI job analyzers.
              </p>
              <div className="flex gap-3">
                <SocialIcon icon={<Heart size={16} />} />
                <SocialIcon icon={<Globe size={16} />} />
                <SocialIcon icon={<Award size={16} />} />
              </div>
            </div>
            
            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-6 uppercase tracking-wider">Platform</h4>
              <ul className="space-y-3.5 text-slate-500 dark:text-slate-400 text-sm">
                <li><Link to="/home" className="hover:text-secondary transition-colors">Dashboard</Link></li>
                <li><Link to="/discuss" className="hover:text-secondary transition-colors">Forums</Link></li>
                <li><Link to="/resume" className="hover:text-secondary transition-colors">AI Resume Checker</Link></li>
                <li><Link to="/signup" className="hover:text-secondary transition-colors">Join Community</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-6 uppercase tracking-wider">Resources</h4>
              <ul className="space-y-3.5 text-slate-500 dark:text-slate-400 text-sm">
                <li><a href="#" className="hover:text-secondary transition-colors">Help Articles</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Career Strategies</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Milestones</a></li>
                <li><a href="#" className="hover:text-secondary transition-colors">Integrations</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-slate-900 dark:text-white text-sm mb-6 uppercase tracking-wider">Academics</h4>
              <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-3">
                Main Campus Center Block, <br/>Tech University, India.
              </p>
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-350">support@campusconnect.edu</p>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-100 dark:border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-400 dark:text-slate-500 text-xs">© 2026 Campus Connect. Built for students, with precision.</p>
            <div className="flex gap-6 text-xs text-slate-400 dark:text-slate-500">
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-slate-900 dark:hover:text-white transition-colors">Cookie Setup</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description, bgGlow }: { icon: ReactNode; title: string; description: string; bgGlow: string }) {
  return (
    <motion.div
      whileHover={{ y: -6, scale: 1.01 }}
      className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-premium border border-slate-100/80 dark:border-slate-800/80 hover:border-slate-200 dark:hover:border-slate-700 transition-all duration-300 relative overflow-hidden group"
    >
      <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${bgGlow} rounded-full blur-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
      <div className="relative z-10 space-y-5">
        <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800/60 rounded-xl flex items-center justify-center shadow-sm border border-slate-100/65 dark:border-slate-750/65">
          {icon}
        </div>
        <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white tracking-tight">{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-405 leading-relaxed">{description}</p>
      </div>
    </motion.div>
  );
}

function CompanyLogo({ name }: { name: string }) {
  return (
    <span className="text-xl font-display font-black text-slate-400 dark:text-slate-600 hover:text-slate-900 dark:hover:text-white transition-colors duration-350 tracking-tighter cursor-default selection:bg-transparent">
      {name}
    </span>
  );
}

function StatItem({ value, label }: { value: string; label: string }) {
  return (
    <div className="space-y-1">
      <p className="text-3xl lg:text-4.5xl font-display font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-400 tracking-tight">{value}</p>
      <p className="text-slate-450 text-[10px] uppercase font-bold tracking-widest">{label}</p>
    </div>
  );
}

function StepItem({ number, title, description }: { number: string; title: string; description: string }) {
  return (
    <div className="text-center relative space-y-4">
      <div className="w-14 h-14 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-750 rounded-2xl flex items-center justify-center mx-auto relative z-10 shadow-premium">
        <span className="text-base font-display font-bold text-secondary dark:text-cyan-400">{number}</span>
      </div>
      <h3 className="text-base font-bold text-slate-900 dark:text-white font-display tracking-tight">{title}</h3>
      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-[200px] mx-auto">{description}</p>
    </div>
  );
}

function TestimonialCard({ quote, author, role }: { quote: string; author: string; role: string }) {
  return (
    <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-premium hover:shadow-premium-xl transition-all duration-300 flex flex-col justify-between">
      <p className="text-slate-600 dark:text-slate-400 italic text-sm leading-relaxed mb-6">"{quote}"</p>
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-705 rounded-xl flex items-center justify-center text-secondary font-black text-xs shrink-0 select-none">
          {author[0]}
        </div>
        <div>
          <p className="font-extrabold text-slate-900 dark:text-white text-sm">{author}</p>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-0.5">{role}</p>
        </div>
      </div>
    </div>
  );
}

function SocialIcon({ icon }: { icon: ReactNode }) {
  return (
    <a href="#" className="w-9 h-9 bg-slate-50 dark:bg-slate-850 rounded-xl flex items-center justify-center text-slate-400 dark:text-slate-500 hover:bg-secondary hover:text-white hover:border-transparent border border-slate-200/50 dark:border-slate-800/80 transition-all shadow-sm">
      {icon}
    </a>
  );
}
