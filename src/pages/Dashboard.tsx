import { useState, useEffect } from 'react';
import { storage } from '../lib/storage';
import { User, Profile, Opportunity } from '../types';
import { 
  MessageSquare, 
  User as UserIcon,
  Briefcase,
  ArrowRight,
  Sparkles,
  BookOpen,
  Calendar,
  Layers,
  ChevronRight,
  TrendingUp,
  Award
} from 'lucide-react';
import Card from '../components/Card';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';

export default function Dashboard() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [recentChats, setRecentChats] = useState<{ userId: string; name: string }[]>([]);
  const [jobs, setJobs] = useState<Opportunity[]>([]);

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    setUser(currentUser);
    if (currentUser) {
      const p = storage.getProfiles().find(pr => pr.userId === currentUser.id);
      if (p) setProfile(p);

      // Fetch Recent Chats
      const allMessages = storage.getMessages();
      const allUsers = storage.getUsers();
      const chatPartnerIds = Array.from(new Set(
        allMessages
          .filter(m => m.senderId === currentUser.id || m.receiverId === currentUser.id)
          .map(m => m.senderId === currentUser.id ? m.receiverId : m.senderId)
      ));
      
      const partners = chatPartnerIds.map(id => {
        const partnerUser = allUsers.find(u => u.id === id);
        return {
          userId: id,
          name: partnerUser?.name || 'Unknown User'
        };
      });
      setRecentChats(partners);
    }
    setJobs(storage.getJobs());
  }, []);

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-3 duration-300">
      
      {/* Top Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* Welcome Block */}
        <div className="lg:col-span-8 flex flex-col justify-between p-8 bg-gradient-to-tr from-slate-900 to-slate-950 dark:from-slate-900 dark:to-slate-950 rounded-[32px] text-white shadow-premium relative overflow-hidden group border border-slate-800">
          <div className="absolute top-0 right-0 w-80 h-80 bg-secondary/15 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2 animate-soft-pulse pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-accent/10 rounded-full blur-3xl -translate-x-1/2 translate-y-1/2 animate-soft-pulse-delayed pointer-events-none" />
          
          <div className="relative z-10 space-y-6">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-white/10 backdrop-blur-md rounded-full text-[10px] font-bold uppercase tracking-wider text-cyan-305 border border-white/5">
              <Sparkles size={12} className="text-accent animate-pulse" />
              <span>Campus Ecosystem Active</span>
            </div>
            
            <div className="space-y-2">
              <h1 className="text-3xl lg:text-4xl font-display font-black tracking-tight leading-none">
                Welcome back, <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-cyan-500 to-secondary">{user?.name}!</span>
              </h1>
              <p className="text-slate-400 text-sm max-w-md font-medium leading-relaxed">
                Connect with alumni, discover high-potential jobs, and prepare your portfolios using our AI analyzer.
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-wrap gap-x-8 gap-y-4 pt-10 border-t border-slate-800 mt-8 text-xs font-mono text-slate-400">
            <div>
              <span className="text-slate-500">ID REGISTRY /</span>{' '}
              <span className="text-slate-200 font-semibold text-white uppercase">{user?.rollNumber || user?.email?.split('@')[0] || '2022CS101'}</span>
            </div>
            <div>
              <span className="text-slate-500">ACCOUNT TYPE /</span>{' '}
              <span className="text-cyan-400 font-extrabold uppercase">{user?.role}</span>
            </div>
          </div>
        </div>

        {/* Quick Activity Ticker */}
        <div className="lg:col-span-4 flex flex-col justify-between">
          <Card 
            title="Referral Loop" 
            className="h-full" 
            icon={<Briefcase size={16} className="text-secondary" />}
            subtitle="Recent alumni job postings"
          >
            <div className="space-y-3.5 mt-2">
              {jobs.slice(0, 3).map((job) => (
                <Link 
                  key={job.id} 
                  to="/career" 
                  className="flex gap-4 p-3 hover:bg-slate-50 dark:hover:bg-slate-800 rounded-2xl transition-all border border-transparent hover:border-slate-100 dark:hover:border-slate-700/50 group"
                >
                  <div className="w-10 h-10 bg-blue-50 dark:bg-blue-950/50 text-secondary dark:text-blue-400 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-gradient-to-tr group-hover:from-secondary group-hover:to-blue-500 group-hover:text-white transition-all shadow-sm">
                    <Briefcase size={16} />
                  </div>
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-xs font-bold text-slate-900 dark:text-white truncate group-hover:text-secondary transition-colors">
                      {job.title}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide">
                      {job.company} • {job.type}
                    </p>
                  </div>
                  <ChevronRight size={14} className="text-slate-300 dark:text-slate-600 transition-transform group-hover:translate-x-0.5" />
                </Link>
              ))}
              
              {jobs.length === 0 && (
                <div className="py-6 text-center text-slate-400 dark:text-slate-500 italic text-xs">
                  No notifications recorded.
                </div>
              )}

              <Link 
                to="/career" 
                className="flex items-center justify-center gap-1 w-full text-center text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest hover:text-secondary transition-colors pt-3 border-t border-slate-100/50 dark:border-slate-800/50"
              >
                <span>View All Career Postings</span>
                <ArrowRight size={12} />
              </Link>
            </div>
          </Card>
        </div>
      </div>

      {/* Main Grid Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Academic Profile Summary Widget */}
        <div className="lg:col-span-4 lg:order-2">
          <Card title="Mentor Summary" icon={<UserIcon size={16} />} subtitle="Academic registry info">
            <div className="space-y-6 mt-2">
              <div className="p-4 bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-slate-100/50 dark:border-slate-800/50 flex items-center justify-between">
                <div>
                  <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mb-0.5">Stream & Year</p>
                  <p className="text-sm font-bold text-slate-800 dark:text-white">{profile?.branch || 'CSE'} Department • Year {profile?.year || '4'}</p>
                </div>
                <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-secondary dark:text-blue-400 flex items-center justify-center shrink-0">
                  <Layers size={14} />
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <div className="flex justify-between items-center pb-3 border-b border-slate-100/50 dark:border-slate-900">
                  <span className="text-slate-400 dark:text-slate-500 font-semibold">Active Mentor Status</span>
                  <span className="px-2.5 py-1 bg-green-500/10 text-emerald-600 rounded-full font-bold uppercase tracking-wider text-[10px]">{profile?.status || 'Active'}</span>
                </div>
                {profile?.company && (
                  <div className="flex justify-between items-center pb-3 border-b border-slate-100/50 dark:border-slate-900">
                    <span className="text-slate-400 dark:text-slate-500 font-semibold">Affiliated Company</span>
                    <span className="font-bold text-slate-800 dark:text-white">{profile.company}</span>
                  </div>
                )}
                {profile?.role && (
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400 dark:text-slate-500 font-semibold">Current Role</span>
                    <span className="font-bold text-slate-800 dark:text-white">{profile.role}</span>
                  </div>
                )}
              </div>

              <Link to="/profile" className="block w-full">
                <button className="w-full py-3.5 bg-slate-900 hover:bg-black dark:bg-slate-800 dark:hover:bg-slate-700 text-white rounded-2xl font-bold flex items-center justify-center gap-1.5 transition-all text-xs border border-transparent dark:border-slate-700">
                  <span>Update Hub Profile</span>
                  <ArrowRight size={14} />
                </button>
              </Link>
            </div>
          </Card>
        </div>

        {/* Messaging Logs Widget */}
        <div className="lg:col-span-8 lg:order-1">
          <Card title="Active Discussions" icon={<MessageSquare size={16} />} subtitle="Pick up where you left off">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
              {recentChats.length > 0 ? (
                recentChats.map((chat) => (
                  <Link key={chat.userId} to="/networking" className="group">
                    <div className="flex items-center gap-4 p-4 rounded-2xl bg-slate-100/40 dark:bg-slate-800/30 border border-slate-200/40 dark:border-slate-800/45 group-hover:bg-white dark:group-hover:bg-slate-800 group-hover:border-blue-100 dark:group-hover:border-blue-900 group-hover:shadow-lg transition-all duration-300">
                      <div className="w-10 h-10 bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-700 rounded-xl flex items-center justify-center text-secondary dark:text-blue-400 shadow-sm shrink-0 group-hover:bg-secondary group-hover:text-white group-hover:border-transparent transition-all">
                        <UserIcon size={18} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-slate-900 dark:text-white text-sm truncate">{chat.name}</p>
                        <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider mt-0.5">Dual-Way Channel Active</p>
                      </div>
                      <ArrowRight size={14} className="text-slate-300 dark:text-slate-600 transform group-hover:translate-x-1 transition-all" />
                    </div>
                  </Link>
                ))
              ) : (
                <div className="col-span-2 py-10 text-center flex flex-col items-center justify-center space-y-3 bg-slate-50 dark:bg-slate-900/30 rounded-2xl border border-dashed border-slate-200 dark:border-slate-800">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-900 flex items-center justify-center text-slate-400">
                    <MessageSquare size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">No conversations recorded yet.</p>
                    <Link to="/networking" className="text-secondary dark:text-cyan-400 font-bold text-[11px] uppercase tracking-wider mt-1.5 inline-block hover:underline">
                      Find College Mentors
                    </Link>
                  </div>
                </div>
              )}
            </div>
          </Card>
        </div>

      </div>
    </div>
  );
}
