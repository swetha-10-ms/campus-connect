import { useState, useEffect, FormEvent } from 'react';
import { storage } from '../lib/storage';
import { Profile, Message, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Briefcase, MessageSquare, Filter, Send, X, User as UserIcon, HelpCircle } from 'lucide-react';
import Card from '../components/Card';

export default function Networking() {
  const [user, setUser] = useState<User | null>(null);
  const [profiles, setProfiles] = useState<Profile[]>([]);
  const [filteredProfiles, setFilteredProfiles] = useState<Profile[]>([]);
  
  // Filters
  const [branchFilter, setBranchFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  
  // Messaging
  const [activeChat, setActiveChat] = useState<{ userId: string; name: string } | null>(null);
  const [messageText, setMessageText] = useState('');
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [recentChats, setRecentChats] = useState<{ userId: string; name: string }[]>([]);

  useEffect(() => {
    const currentUser = storage.getCurrentUser();
    setUser(currentUser);
    setProfiles(storage.getProfiles());

    if (currentUser) {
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
  }, []);

  useEffect(() => {
    let result = profiles;
    if (branchFilter) result = result.filter(p => p.branch === branchFilter);
    if (yearFilter) result = result.filter(p => p.year === yearFilter);
    if (companyFilter) result = result.filter(p => p.company?.toLowerCase().includes(companyFilter.toLowerCase()));
    setFilteredProfiles(result);
  }, [profiles, branchFilter, yearFilter, companyFilter]);

  const openChat = (partner: { userId: string; name: string }) => {
    setActiveChat(partner);
    const allMessages = storage.getMessages();
    const filtered = allMessages.filter(m => 
      (m.senderId === user?.id && m.receiverId === partner.userId) ||
      (m.senderId === partner.userId && m.receiverId === user?.id)
    );
    setChatMessages(filtered);
  };

  const handleSendMessage = (e: FormEvent) => {
    e.preventDefault();
    if (!user || !activeChat || !messageText) return;

    const newMessage: Message = {
      id: Math.random().toString(36).substr(2, 9),
      senderId: user.id,
      receiverId: activeChat.userId,
      text: messageText,
      timestamp: Date.now(),
    };

    storage.saveMessage(newMessage);
    setChatMessages([...chatMessages, newMessage]);
    setMessageText('');

    setRecentChats(prev => {
      if (prev.some(c => c.userId === activeChat.userId)) return prev;
      return [{ userId: activeChat.userId, name: activeChat.name }, ...prev];
    });
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Header section with instructions */}
      <div className="space-y-1.5">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight">Networking Hub</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">Explore senior rosters, contact verified alumni, and receive direct career advice.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Left Section: Active Filters & Mentors Cards Grid */}
        <div className="lg:col-span-8 space-y-6">
          <Card title="Mentor Search Filter" icon={<Filter size={15} className="text-secondary" />}>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-2">
              <select 
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-905 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary transition-all font-semibold text-sm cursor-pointer"
              >
                <option value="">All Streams</option>
                <option value="CSE">CSE</option>
                <option value="IT">IT</option>
                <option value="ECE">ECE</option>
                <option value="MECH">MECH</option>
              </select>
              
              <select 
                value={yearFilter}
                onChange={(e) => setYearFilter(e.target.value)}
                className="px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-905 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary transition-all font-semibold text-sm cursor-pointer"
              >
                <option value="">All Academic Years</option>
                <option value="1">1st Year</option>
                <option value="2">2nd Year</option>
                <option value="3">3rd Year</option>
                <option value="4">4th Year</option>
              </select>
              
              <input 
                type="text"
                placeholder="Enterprise name (e.g. Google)..."
                value={companyFilter}
                onChange={(e) => setCompanyFilter(e.target.value)}
                className="px-4.5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary transition-all text-sm font-medium placeholder:text-slate-400"
              />
            </div>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <AnimatePresence>
              {filteredProfiles.length > 0 ? (
                filteredProfiles.map((profile) => (
                  <motion.div 
                    layout
                    key={profile.userId}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.97 }}
                    transition={{ duration: 0.35 }}
                  >
                    <Card className="h-full flex flex-col justify-between hover:shadow-premium-xl transition-all duration-300">
                      <div>
                        <div className="flex justify-between items-start gap-4 mb-4">
                          <div className="w-12 h-12 bg-slate-50 dark:bg-slate-800/80 border border-slate-100 dark:border-slate-705 rounded-2xl flex items-center justify-center text-secondary dark:text-blue-450 shadow-sm shrink-0">
                            <span className="text-sm font-display font-black select-none">{profile.name[0]}</span>
                          </div>
                          
                          <span className={`px-2.5 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${
                            profile.status === 'Placed' 
                              ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/10' 
                              : 'bg-blue-500/10 text-secondary border-blue-500/10'
                          }`}>
                            {profile.status}
                          </span>
                        </div>

                        <h3 className="text-base font-bold font-display text-slate-950 dark:text-white tracking-tight leading-none mb-1">{profile.name}</h3>
                        <p className="text-xs text-slate-405 dark:text-slate-450 font-semibold mb-4">{profile.branch} Department • Year {profile.year}</p>
                        
                        {profile.company && (
                          <div className="mb-5 p-3.5 bg-slate-50 dark:bg-slate-800/40 rounded-xl border border-slate-100/50 dark:border-slate-800/50">
                            <p className="text-[9px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-widest mb-1">Corporate Placement</p>
                            <p className="text-xs font-bold text-slate-705 dark:text-slate-200 leading-snug">{profile.role} @ {profile.company}</p>
                          </div>
                        )}
                      </div>

                      <button 
                        onClick={() => openChat({ userId: profile.userId, name: profile.name })}
                        className="w-full py-3 bg-secondary hover:bg-blue-700 text-white rounded-xl font-bold transition-all text-xs flex items-center justify-center gap-1.5 shadow-sm shadow-blue-500/10 cursor-pointer uppercase tracking-wider font-mono"
                      >
                        <MessageSquare size={14} />
                        Launch Chat
                      </button>
                    </Card>
                  </motion.div>
                ))
              ) : (
                <div className="col-span-2 py-16 text-center bg-white dark:bg-slate-900 border border-dashed border-slate-205 dark:border-slate-800 p-8 rounded-[32px] flex flex-col items-center justify-center space-y-4 shadow-sm">
                  <div className="w-14 h-14 bg-slate-50 dark:bg-slate-850 text-slate-300 dark:text-slate-700 border border-slate-100 rounded-2xl flex items-center justify-center">
                    <UserIcon size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-805 dark:text-white">Mentorship Records Clear</p>
                    <p className="text-xs text-slate-400 mt-1">No seniors match specified department or filter tags.</p>
                  </div>
                </div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Right Section: Contacts Logs */}
        <div className="lg:col-span-4 space-y-6">
          <Card title="Active Discussions" icon={<MessageSquare size={15} className="text-secondary" />}>
            <div className="space-y-4 mt-2">
              {recentChats.length > 0 ? (
                recentChats.map((chat) => (
                  <button
                    key={chat.userId}
                    onClick={() => openChat(chat)}
                    className="w-full flex items-center gap-3 p-3 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800 border border-transparent hover:border-slate-100 dark:hover:border-slate-700 text-left group transition-all"
                  >
                    <div className="w-9 h-9 bg-slate-50 dark:bg-slate-850 rounded-xl flex items-center justify-center text-secondary dark:text-blue-450 group-hover:bg-secondary group-hover:text-white group-hover:border-transparent transition-all border border-slate-100/50 dark:border-slate-750/55 shrink-0 select-none">
                      <span className="text-xs font-bold font-display uppercase">{chat.name[0]}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-bold text-slate-900 dark:text-white text-xs truncate leading-none mb-1">{chat.name}</p>
                      <p className="text-[9px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">Expand Conversation</p>
                    </div>
                  </button>
                ))
              ) : (
                <p className="text-center text-slate-400 dark:text-slate-500 py-6 text-xs font-semibold italic">No active networking channels log.</p>
              )}
            </div>
          </Card>

          <Card title="Hub Advising Notes" icon={<HelpCircle size={15} className="text-secondary" />}>
            <div className="p-4 bg-blue-500/5 dark:bg-blue-950/20 rounded-2xl border border-secondary/15 dark:border-secondary/10">
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Aim to contact seniors positioned inside your aspirational corporations first. Ask direct questions touching core preparation pipelines and platform stacks.
              </p>
            </div>
          </Card>
        </div>
      </div>

      {/* Chat Pop-up Overlay Component */}
      <AnimatePresence>
        {activeChat && (
          <div className="fixed inset-0 bg-slate-950/35 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="w-full max-w-lg bg-white dark:bg-slate-900 rounded-[32px] shadow-premium-xl overflow-hidden flex flex-col h-[550px] border border-slate-100 dark:border-slate-800"
            >
              {/* Overlay Header */}
              <div className="p-4.5 lg:p-5 border-b border-slate-100 dark:border-slate-850 flex items-center justify-between bg-white dark:bg-slate-900">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-705 rounded-xl flex items-center justify-center text-secondary shrink-0 font-bold text-xs select-none">
                    {activeChat.name[0]}
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-sm leading-none mb-1">{activeChat.name}</h3>
                    <p className="text-[9px] text-emerald-500 font-extrabold uppercase tracking-widest">Active Mentoring Tunnel</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => setActiveChat(null)}
                  className="p-1.5 hover:bg-slate-100 dark:hover:bg-slate-805 rounded-full transition-colors text-slate-400 hover:text-slate-700"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Chat Timeline list */}
              <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-slate-50/15 dark:bg-slate-950/20">
                {chatMessages.map((msg) => (
                  <div 
                    key={msg.id}
                    className={`flex ${msg.senderId === user?.id ? 'justify-end' : 'justify-start'}`}
                  >
                    <div className={`max-w-[80%] px-4.5 py-2.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      msg.senderId === user?.id 
                        ? 'bg-secondary text-white rounded-tr-none shadow-blue-500/10' 
                        : 'bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-205 border border-slate-100 dark:border-slate-705 rounded-tl-none'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat input box */}
              <form onSubmit={handleSendMessage} className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-850 flex gap-3.5">
                <input 
                  type="text"
                  placeholder="Formulate your networking query here..."
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value)}
                  className="flex-1 px-5 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-xs font-semibold placeholder:text-slate-400 transition-all animate-none"
                />
                <button 
                  type="submit"
                  className="p-3 bg-secondary hover:bg-blue-700 text-white rounded-2xl transition-all shadow-md shadow-blue-500/10 shrink-0 cursor-pointer"
                >
                  <Send size={16} />
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
