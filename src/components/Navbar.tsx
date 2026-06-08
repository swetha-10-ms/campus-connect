import { User } from '../types';
import { LogOut, GraduationCap, MoreVertical, Briefcase, User as UserIcon, Sun, Moon } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
}

export default function Navbar({ user, onLogout }: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const isLanding = location.pathname === '/';
  const [showMenu, setShowMenu] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 h-16 z-50 flex items-center px-6 justify-between transition-all duration-300 ${
      isLanding && !user 
        ? 'bg-slate-50/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/50' 
        : 'bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-100 dark:border-slate-800/80 shadow-premium'
    }`}>
      <Link to={user ? "/home" : "/"} className="flex items-center gap-2.5">
        <div className="w-9 h-9 bg-gradient-to-tr from-secondary to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-secondary/25 dark:shadow-none">
          <GraduationCap className="text-white" size={20} />
        </div>
        <span className="text-lg font-bold font-display tracking-tight text-slate-900 dark:text-white">Campus<span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-pink-500">Connect</span></span>
      </Link>

      <div className="flex items-center gap-2 md:gap-4">
        <button
          onClick={toggleTheme}
          className="p-2 text-slate-400 hover:text-secondary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
          title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>

        {user ? (
          <div className="flex items-center gap-2 md:gap-4 relative" ref={menuRef}>
            <div className="hidden md:flex flex-col items-end mr-1">
              <span className="text-sm font-bold text-slate-900 dark:text-white leading-none">{user.name}</span>
              <span className="text-[9px] font-bold uppercase tracking-wider text-secondary mt-1 bg-secondary/10 dark:bg-secondary/20 px-2.5 py-0.5 rounded-full">{user.role}</span>
            </div>

            <button
              onClick={() => setShowMenu(!showMenu)}
              className="p-2 text-slate-400 hover:text-secondary hover:bg-slate-50 dark:hover:bg-slate-800 rounded-xl transition-all"
            >
              <MoreVertical size={18} />
            </button>

            {showMenu && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-2xl shadow-xl shadow-slate-200/50 dark:shadow-black/50 py-2 z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
                <Link 
                  to="/profile" 
                  onClick={() => setShowMenu(false)}
                  className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 transition-colors"
                >
                  <UserIcon size={16} className="text-secondary" />
                  <span className="text-sm font-bold">Profile Settings</span>
                </Link>
                <div className="h-px bg-slate-100 dark:bg-slate-700 my-2" />
                <button
                  onClick={() => {
                    setShowMenu(false);
                    onLogout();
                  }}
                  className="w-full px-4 py-3 text-left flex items-center gap-3 hover:bg-red-50 dark:hover:bg-red-950/20 text-red-600 transition-colors"
                >
                  <LogOut size={16} />
                  <span className="text-sm font-bold">Sign Out</span>
                </button>
              </div>
            )}
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link to="/discuss" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-secondary transition-all">Discuss</Link>
            <Link to="/login" className="text-sm font-medium text-slate-600 dark:text-slate-400 hover:text-secondary transition-all">Login</Link>
            <Link 
              to="/signup" 
              className="px-5 py-2 bg-gradient-to-r from-secondary to-pink-500 text-white rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-md shadow-secondary/15 dark:shadow-none"
            >
              Sign Up
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
