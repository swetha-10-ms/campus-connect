import { NavLink } from 'react-router-dom';
import { 
  BarChart3, 
  BookOpen, 
  MessageSquare, 
  FileText, 
  User as UserIcon, 
  LayoutDashboard,
  Users,
  Briefcase,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { useState } from 'react';

interface SidebarProps {
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}

export default function Sidebar({ isOpen, setIsOpen }: SidebarProps) {
  const menuItems = [
    { icon: <LayoutDashboard size={18} />, label: 'Dashboard', to: '/home' },
    { icon: <UserIcon size={18} />, label: 'Profile', to: '/profile' },
    { icon: <BookOpen size={18} />, label: 'Notes', to: '/notes' },
    { icon: <MessageSquare size={18} />, label: 'Discuss Forum', to: '/discuss' },
    { icon: <Briefcase size={18} />, label: 'Career Opportunities', to: '/career' },
    { icon: <Users size={18} />, label: 'Networking', to: '/networking' },
    { icon: <FileText size={18} />, label: 'Resume Checker', to: '/resume' },
  ];

  return (
    <div 
      className={`fixed left-0 top-16 bottom-0 bg-white dark:bg-slate-900 border-r border-slate-100 dark:border-slate-800/50 transition-all duration-300 z-40 ${
        isOpen ? 'w-64' : 'w-20'
      }`}
    >
      <div className="flex flex-col h-full py-6">
        <div className="space-y-1.5 px-4">
          {menuItems.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              end={item.to === '/home'}
              className={({ isActive }) =>
                `flex items-center gap-3.5 px-4.5 py-3 rounded-2xl transition-all duration-200 font-medium text-sm group ${
                  isActive 
                    ? 'bg-gradient-to-tr from-secondary to-pink-500 text-white shadow-lg shadow-secondary/20 dark:shadow-none' 
                    : 'text-slate-500 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white'
                }`
              }
            >
              <div className="flex-shrink-0 transition-transform duration-200 group-hover:scale-105">{item.icon}</div>
              <span className={`font-semibold whitespace-nowrap transition-opacity duration-300 ${
                isOpen ? 'opacity-100' : 'opacity-0 w-0 overflow-hidden'
              }`}>
                {item.label}
              </span>
            </NavLink>
          ))}
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="mt-auto h-12 w-full flex items-center justify-center text-slate-400 hover:text-secondary hover:bg-slate-50 dark:hover:bg-slate-800 transition-all border-t border-slate-100 dark:border-slate-800/50"
        >
          {isOpen ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
        </button>
      </div>
    </div>
  );
}
