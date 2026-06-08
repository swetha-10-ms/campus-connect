import { useState, FormEvent } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { storage } from '../lib/storage';
import { motion } from 'motion/react';
import { LogIn, User as UserIcon, GraduationCap } from 'lucide-react';

import { User } from '../types';

interface LoginProps {
  onLogin: (user: User) => void;
}

export default function Login({ onLogin }: LoginProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'student' | 'senior'>('student');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setError('Please fill in all fields');
      return;
    }

    const users = storage.getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
      storage.setCurrentUser(user);
      onLogin(user);
      navigate('/home');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex items-center justify-center p-6 transition-colors duration-300">
      <motion.div 
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md bg-white dark:bg-slate-900 rounded-[32px] shadow-premium hover:shadow-premium-xl border border-slate-100 dark:border-slate-800 p-8"
      >
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-tr from-secondary to-pink-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-secondary/25">
            <GraduationCap className="text-white" size={24} />
          </div>
          <h1 className="text-2xl font-bold font-display text-slate-905 dark:text-white tracking-tight">Welcome back</h1>
          <p className="text-slate-400 dark:text-slate-505 text-xs mt-1 font-semibold">Sign in to your professional campus dashboard</p>
        </div>

        <div className="flex gap-2 mb-6 p-1 bg-slate-50 dark:bg-slate-800 rounded-xl border border-slate-100 dark:border-slate-700/50">
          <button
            onClick={() => setRole('student')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              role === 'student' ? 'bg-white dark:bg-slate-700 text-secondary dark:text-secondary shadow-sm' : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-gray-200'
            }`}
          >
            Student
          </button>
          <button
            onClick={() => setRole('senior')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              role === 'senior' ? 'bg-white dark:bg-slate-700 text-secondary dark:text-secondary shadow-sm' : 'text-slate-400 dark:text-slate-500 hover:text-slate-700 dark:hover:text-gray-200'
            }`}
          >
            Senior / Alumni
          </button>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-505 uppercase tracking-widest">Email / Roll Number</label>
            <input
              type="text"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4.5 py-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all placeholder:text-slate-400 font-semibold"
              placeholder="Enter your email"
            />
          </div>
          <div className="space-y-1">
            <label className="block text-[10px] font-bold text-slate-400 dark:text-slate-505 uppercase tracking-widest">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4.5 py-3 bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-secondary/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all placeholder:text-slate-400 font-semibold"
              placeholder="••••••••"
            />
          </div>

          {error && <p className="text-red-500 text-xs font-medium">{error}</p>}

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-secondary to-pink-500 text-white py-3.5 rounded-xl font-bold hover:opacity-90 transition-all flex items-center justify-center gap-2 mt-4 shadow-md shadow-secondary/15 dark:shadow-none text-xs uppercase tracking-widest font-mono"
          >
            <LogIn size={14} />
            Sign In
          </button>
        </form>

        <div className="mt-6 p-4 bg-secondary/5 dark:bg-secondary/10 rounded-2xl border border-secondary/15 dark:border-secondary/20">
          <p className="text-[10px] font-bold uppercase tracking-wider text-secondary dark:text-secondary mb-1">Demo Credentials</p>
          <p className="text-xs text-slate-600 dark:text-slate-300">Email: <span className="font-semibold select-all">rahul@college.edu</span></p>
          <p className="text-xs text-slate-600 dark:text-slate-300">Password: <span className="font-semibold">password</span></p>
        </div>

        <p className="text-center mt-6 text-xs text-slate-405 dark:text-slate-400 font-semibold">
          Don't have an account?{' '}
          <Link to="/signup" className="text-secondary dark:text-secondary font-bold hover:underline">
            Sign up
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
