import { useState, useEffect, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { storage } from '../lib/storage';
import { Profile as ProfileType, User } from '../types';
import { motion } from 'motion/react';
import { Save, User as UserIcon, Building2, Briefcase, GraduationCap, CheckCircle2 } from 'lucide-react';
import Card from '../components/Card';

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<ProfileType | null>(null);
  const [name, setName] = useState('');
  const [branch, setBranch] = useState<'CSE' | 'IT' | 'ECE' | 'MECH'>('CSE');
  const [year, setYear] = useState<'1' | '2' | '3' | '4'>('4');
  const [company, setCompany] = useState('');
  const [role, setRole] = useState('');
  const [status, setStatus] = useState<'Placed' | 'Intern' | 'Searching'>('Searching');
  const [success, setSuccess] = useState(false);
  
  const navigate = useNavigate();

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    if (!currentUser) {
      navigate('/login');
      return;
    }
    setUser(currentUser);
    
    const existingProfile = storage.getProfiles().find(p => p.userId === currentUser.id);
    if (existingProfile) {
      setProfile(existingProfile);
      setName(existingProfile.name);
      setBranch(existingProfile.branch);
      setYear(existingProfile.year);
      setCompany(existingProfile.company || '');
      setRole(existingProfile.role || '');
      setStatus(existingProfile.status);
    } else {
      setName(currentUser.name);
    }
  }, [navigate]);

  const handleSave = (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const newProfile: ProfileType = {
      userId: user.id,
      name,
      branch,
      year,
      company,
      role,
      status,
    };

    storage.saveProfile(newProfile);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in duration-300">
      <div className="space-y-1 pb-1 border-b border-slate-100 dark:border-slate-800">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight">Your Profile</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Update your professional characteristics, department stream, and corporate status</p>
      </div>

      <Card>
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex items-center gap-6 mb-8">
            <div className="w-16 h-16 bg-blue-500/10 dark:bg-blue-900/40 rounded-2xl flex items-center justify-center text-secondary dark:text-blue-400 shadow-inner">
              <UserIcon size={24} />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white leading-none mb-1.5">{name || 'Set Your Name'}</h3>
              <p className="text-[9px] text-secondary dark:text-blue-400 font-black uppercase tracking-wider bg-blue-50/70 dark:bg-blue-900/40 px-2.5 py-1 rounded-full">{user?.role} Profile Active</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <UserIcon size={12} /> Full Name
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all placeholder:text-slate-400 font-semibold"
                placeholder="Enter your name"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <GraduationCap size={12} /> Stream Branch
              </label>
              <select
                value={branch}
                onChange={(e) => setBranch(e.target.value as any)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary transition-all font-semibold text-sm text-slate-900 dark:text-white cursor-pointer"
              >
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <GraduationCap size={12} /> Academic Year
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value as any)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary transition-all font-semibold text-sm text-slate-900 dark:text-white cursor-pointer"
              >
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <CheckCircle2 size={12} /> Employment Status
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as any)}
                className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary transition-all font-semibold text-sm text-slate-900 dark:text-white cursor-pointer"
              >
                <option value="Searching">Searching</option>
                <option value="Intern">Intern</option>
                <option value="Placed">Placed</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Building2 size={12} /> Corporate Company
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                className="w-full px-4.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all placeholder:text-slate-400 font-semibold"
                placeholder="e.g. Google, Microsoft"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest flex items-center gap-2">
                <Briefcase size={12} /> Corporate Role
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="w-full px-4.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all placeholder:text-slate-400 font-semibold"
                placeholder="e.g. SDE Intern"
              />
            </div>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-slate-100 dark:border-slate-800">
            {success && (
              <motion.p 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center gap-2"
              >
                <CheckCircle2 size={16} /> settings stored successfully
              </motion.p>
            )}
            <button
              type="submit"
              className="ml-auto bg-secondary text-white px-8 py-3.5 rounded-2xl font-bold hover:bg-blue-700 transition-all flex items-center gap-2 shadow-lg shadow-blue-500/10 cursor-pointer text-xs uppercase tracking-widest font-mono"
            >
              <Save size={14} />
              Save Settings
            </button>
          </div>
        </form>
      </Card>
    </div>
  );
}
