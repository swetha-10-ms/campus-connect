import { useState, useEffect, FormEvent } from 'react';
import { storage } from '../lib/storage';
import { Opportunity, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Briefcase, Filter, Plus, Calendar, MapPin, Building, ChevronRight, X, ExternalLink } from 'lucide-react';
import Card from '../components/Card';

export default function Career() {
  const [user, setUser] = useState<User | null>(null);
  const [jobs, setJobs] = useState<Opportunity[]>([]);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('');
  
  // Job Posting Modal
  const [showPostingModal, setShowPostingModal] = useState(false);
  const [jobTitle, setJobTitle] = useState('');
  const [company, setCompany] = useState('');
  const [jobDesc, setJobDesc] = useState('');
  const [jobLink, setJobLink] = useState('');
  const [jobType, setJobType] = useState<'Job' | 'Internship'>('Job');

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    setUser(currentUser);
    setJobs(storage.getJobs());
  }, []);

  const handlePostJob = (e: FormEvent) => {
    e.preventDefault();
    if (!user || !jobTitle || !jobDesc) return;

    const newJob: Opportunity = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.name,
      company: company || 'Not specified',
      title: jobTitle,
      description: jobDesc,
      type: jobType,
      link: jobLink || undefined,
      timestamp: Date.now(),
    };

    storage.saveJob(newJob);
    setJobs(storage.getJobs());
    setJobTitle('');
    setCompany('');
    setJobDesc('');
    setJobLink('');
    setShowPostingModal(false);
  };

  const filteredJobs = jobs.filter(j => {
    const matchesSearch = j.title.toLowerCase().includes(search.toLowerCase()) || 
                         j.description.toLowerCase().includes(search.toLowerCase()) ||
                         j.company.toLowerCase().includes(search.toLowerCase()) ||
                         j.authorName.toLowerCase().includes(search.toLowerCase());
    const matchesType = typeFilter ? j.type === typeFilter : true;
    return matchesSearch && matchesType;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Upper Action Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="space-y-1">
          <h1 className="text-2xl lg:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight">Career Opportunities</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Exclusive job listings, active internship registries, and professional referrals.</p>
        </div>
        {(user?.role === 'senior' || user?.role === 'alumni') && (
          <button 
            onClick={() => setShowPostingModal(true)}
            className="flex items-center justify-center gap-1.5 px-6 py-3.5 bg-secondary hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 text-xs font-mono uppercase tracking-wider cursor-pointer"
          >
            <Plus size={16} />
            Post Opportunity
          </button>
        )}
      </div>

      {/* Advanced Filter Rail */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search by title, company, recruiter role..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary shadow-sm text-sm text-slate-900 dark:text-white transition-all font-medium"
          />
        </div>
        
        <select 
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="px-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary shadow-sm text-sm font-semibold text-slate-600 dark:text-slate-350 transition-all cursor-pointer"
        >
          <option value="">All Types</option>
          <option value="Job font-bold">Full-time Jobs</option>
          <option value="Internship font-bold">Internships</option>
        </select>
      </div>

      {/* Opportunities Grid List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence>
          {filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <motion.div 
                layout
                key={job.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.4 }}
              >
                <Card className="h-full hover:shadow-premium-xl transition-all border-l-[3.5px] border-l-secondary flex flex-col justify-between group">
                  <div className="space-y-4">
                    <div className="flex justify-between items-start gap-4">
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white leading-snug tracking-tight group-hover:text-secondary truncate transition-colors">
                          {job.title}
                        </h3>
                        
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="inline-flex items-center gap-1 text-[9px] font-bold text-secondary dark:text-blue-400 bg-blue-50/70 dark:bg-blue-900/40 px-2.5 py-0.5 rounded-md uppercase tracking-wider border border-blue-105/30">
                            <Building size={10} />
                            {job.company}
                          </span>
                          <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wide truncate">
                            via {job.authorName}
                          </span>
                          <span className="text-slate-300 dark:text-slate-700 select-none">•</span>
                          <span className="inline-flex items-center text-[9px] font-bold text-indigo-650 bg-indigo-50 dark:bg-indigo-900/35 px-2.5 py-0.5 rounded-md uppercase tracking-wider">
                            {job.type}
                          </span>
                        </div>
                      </div>
                      
                      <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-705 rounded-xl flex items-center justify-center text-slate-400 group-hover:bg-secondary group-hover:text-white group-hover:border-transparent transition-all shadow-sm shrink-0">
                        <Briefcase size={18} />
                      </div>
                    </div>

                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-4">
                      {job.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-6 border-t border-slate-100/80 dark:border-slate-800/80 flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-1 text-[10px] text-slate-405 dark:text-slate-500 font-bold uppercase tracking-widest leading-none">
                      <Calendar size={11} className="text-slate-400" />
                      {new Date(job.timestamp).toLocaleDateString()}
                    </span>
                    
                    {job.link ? (
                      <a 
                        href={job.link.startsWith('http') ? job.link : `https://${job.link}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4.5 py-2.5 bg-secondary hover:bg-blue-700 text-white rounded-xl font-bold text-xs transition-all cursor-pointer shadow-sm shadow-blue-500/10"
                      >
                        <span>Apply Hub Link</span>
                        <ExternalLink size={12} />
                      </a>
                    ) : (
                      <button className="px-4.5 py-2.5 bg-slate-100 dark:bg-slate-800 hover:bg-secondary hover:text-white text-slate-700 dark:text-slate-300 rounded-xl font-bold text-xs transition-all cursor-pointer">
                        Mark Interest
                      </button>
                    )}
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 py-20 text-center flex flex-col items-center justify-center space-y-4 bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-dashed border-slate-205 dark:border-slate-800 shadow-sm">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-850 text-slate-300 dark:text-slate-700 border border-slate-150 rounded-2xl flex items-center justify-center">
                <Search size={22} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-805 dark:text-white">Opportunities Clear</p>
                <p className="text-xs text-slate-400 mt-1">No vacancies recorded matching your filter parameters.</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Post Opportunity Modal */}
      <AnimatePresence>
        {showPostingModal && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[32px] overflow-hidden shadow-premium-xl border border-slate-100 dark:border-slate-800"
            >
              <div className="p-6 lg:p-7 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Post Opportunity</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Academics referral circle</p>
                </div>
                <button 
                  onClick={() => setShowPostingModal(false)} 
                  className="p-1 text-slate-400 hover:text-slate-650 transition-colors font-bold text-2xl leading-none"
                >
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handlePostJob} className="p-6 lg:p-7 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Opportunity Title</label>
                  <input 
                    required
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="e.g. Associate SDE Intern"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white font-medium transition-all"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Company</label>
                    <input 
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="e.g. Netflix"
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white font-medium transition-all"
                    />
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Employment Type</label>
                    <select 
                      value={jobType}
                      onChange={(e) => setJobType(e.target.value as any)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-905 dark:text-white transition-all font-semibold cursor-pointer"
                    >
                      <option value="Job">Full-time Job</option>
                      <option value="Internship">Internship</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Application URL (Optional)</label>
                  <input 
                    value={jobLink}
                    onChange={(e) => setJobLink(e.target.value)}
                    placeholder="https://company.com/careers/roles"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white font-medium transition-all"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description & Requirements</label>
                  <textarea 
                    required
                    value={jobDesc}
                    onChange={(e) => setJobDesc(e.target.value)}
                    placeholder="Mention role specifications, core tech requirements, and internal referral protocol..."
                    rows={5}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm resize-none text-slate-900 dark:text-white font-medium transition-all"
                  />
                </div>

                <button 
                  type="submit"
                  className="w-full py-4 bg-secondary hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/10 cursor-pointer text-xs font-mono uppercase tracking-widest mt-2"
                >
                  Publish Opportunity
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
