import { useState, useEffect, FormEvent } from 'react';
import { storage } from '../lib/storage';
import { Question, Answer, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Send, User as UserIcon, ChevronDown, ChevronUp, PlusCircle, Sparkles } from 'lucide-react';
import Card from '../components/Card';

export default function Discuss() {
  const [user, setUser] = useState<User | null>(null);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [newTitle, setNewTitle] = useState('');
  const [newText, setNewText] = useState('');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [answerText, setAnswerText] = useState('');

  useEffect(() => {
    setUser(storage.getCurrentUser());
    setQuestions(storage.getQuestions());
  }, []);

  const handlePostQuestion = (e: FormEvent) => {
    e.preventDefault();
    if (!user || !newTitle || !newText) return;

    const newQuestion: Question = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.name,
      title: newTitle,
      text: newText,
      answers: [],
      timestamp: Date.now(),
    };

    storage.saveQuestion(newQuestion);
    setQuestions(storage.getQuestions());
    setNewTitle('');
    setNewText('');
  };

  const handlePostAnswer = (questionId: string) => {
    if (!user || !answerText) return;

    const question = questions.find(q => q.id === questionId);
    if (!question) return;

    const newAnswer: Answer = {
      id: Math.random().toString(36).substr(2, 9),
      authorId: user.id,
      authorName: user.name,
      text: answerText,
      timestamp: Date.now(),
    };

    const updatedQuestion = {
      ...question,
      answers: [...question.answers, newAnswer],
    };

    storage.saveQuestion(updatedQuestion);
    setQuestions(storage.getQuestions());
    setAnswerText('');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight">Discussion Forum</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Collaborative questions, reference notes exchanges, and general community discussions.</p>
      </div>

      {/* Post Question Form */}
      {user ? (
        <Card title="Start a Discussion" icon={<PlusCircle size={16} className="text-secondary" />}>
          <form onSubmit={handlePostQuestion} className="space-y-4.5 mt-2">
            <div className="space-y-1">
              <input
                type="text"
                placeholder="What single question or topic would you like to discuss?"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                className="w-full px-5 py-3.5 bg-slate-50 dark:bg-slate-800/55 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white placeholder:text-slate-400 font-medium transition-all"
              />
            </div>
            
            <div className="space-y-1">
              <textarea
                placeholder="Elaborate on your question or outline background constraints..."
                value={newText}
                onChange={(e) => setNewText(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/55 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary h-28 text-sm resize-none text-slate-900 dark:text-white placeholder:text-slate-400 transition-all font-medium"
              />
            </div>

            <button
              type="submit"
              className="w-full py-4 bg-secondary hover:bg-blue-700 text-white rounded-2xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-blue-500/10 cursor-pointer hover:shadow-blue-500/20 transition-all text-xs uppercase tracking-widest font-mono"
            >
              <Send size={14} />
              Publish Thread
            </button>
          </form>
        </Card>
      ) : (
        <div className="p-6 bg-blue-500/5 border border-secondary/10 text-center rounded-[24px]">
          <p className="text-secondary dark:text-blue-450 font-bold text-sm">Sign in to publish discussion threads or help peers with answers.</p>
        </div>
      )}

      {/* Questions Stack */}
      <div className="space-y-5">
        {questions.length > 0 ? (
          questions.map((q) => (
            <motion.div
              layout
              key={q.id}
              className="bg-white dark:bg-slate-900 rounded-[24px] shadow-premium hover:shadow-premium-xl border border-slate-100/90 dark:border-slate-800/60 overflow-hidden transition-all duration-300"
            >
              <div 
                className="p-6 lg:p-7 cursor-pointer hover:bg-slate-50/50 dark:hover:bg-slate-850 transition-all"
                onClick={() => setExpandedId(expandedId === q.id ? null : q.id)}
              >
                <div className="flex justify-between items-start gap-4 mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-705 rounded-xl flex items-center justify-center text-slate-500 shrink-0 select-none font-bold text-xs">
                      {q.authorName[0]}
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-900 dark:text-white leading-none mb-1">{q.authorName}</p>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wide">{new Date(q.timestamp).toLocaleDateString()}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1 text-[11px] font-bold text-secondary bg-blue-50 dark:bg-blue-900/35 px-2.5 py-1 rounded-full uppercase tracking-wider">
                      <MessageSquare size={12} />
                      {q.answers.length} Responses
                    </span>
                    <div className="p-1 text-slate-400 dark:text-slate-500 hover:text-slate-800 transition-colors">
                      {expandedId === q.id ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </div>
                </div>

                <h3 className="text-lg font-bold font-display text-slate-900 dark:text-white mb-2 leading-snug tracking-tight group-hover:text-secondary">
                  {q.title}
                </h3>
                <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                  {q.text}
                </p>
              </div>

              {/* Collapsed Answers Section */}
              <AnimatePresence>
                {expandedId === q.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    className="border-t border-slate-100/70 dark:border-slate-800 bg-slate-50/20 dark:bg-slate-950/20"
                  >
                    <div className="p-6 lg:p-7 space-y-6">
                      <div className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed whitespace-pre-wrap">
                        {q.text}
                      </div>
                      
                      {/* Sub-Answers Logs */}
                      <div className="space-y-4 pt-6 border-t border-slate-100/80 dark:border-slate-800">
                        <h4 className="font-bold text-slate-900 dark:text-white text-xs uppercase tracking-wider mb-3">Community Responses ({q.answers.length})</h4>
                        
                        {q.answers.map((ans) => (
                          <div key={ans.id} className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-100 dark:border-slate-800/80 shadow-premium">
                            <div className="flex items-center gap-2 mb-2">
                              <div className="w-6 h-6 bg-slate-100 dark:bg-slate-850 rounded-lg flex items-center justify-center text-[9px] font-bold text-slate-500 shrink-0 select-none">
                                {ans.authorName[0]}
                              </div>
                              <span className="text-xs font-bold text-slate-900 dark:text-white">{ans.authorName}</span>
                              <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wider">• {new Date(ans.timestamp).toLocaleDateString()}</span>
                            </div>
                            <p className="text-xs text-slate-605 dark:text-slate-350 leading-relaxed pl-8">
                              {ans.text}
                            </p>
                          </div>
                        ))}
                      </div>

                      {/* Reply Entry Box */}
                      {user && (
                        <div className="pt-6 space-y-3.5 border-t border-slate-100/80 dark:border-slate-800">
                          <textarea
                            placeholder="Provide your helpful insights or solutions..."
                            value={answerText}
                            onChange={(e) => setAnswerText(e.target.value)}
                            className="w-full px-5 py-4 bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary h-20 text-xs resize-none placeholder:text-slate-400 transition-all font-medium"
                          />
                          <button
                            onClick={() => handlePostAnswer(q.id)}
                            className="px-6 py-2.5 bg-secondary text-white rounded-xl font-bold hover:bg-blue-700 transition-all text-xs font-mono uppercase tracking-wide shadow-sm shrink-0 cursor-pointer"
                          >
                            Post Response
                          </button>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))
        ) : (
          <div className="text-center py-20 flex flex-col items-center justify-center space-y-4 bg-white dark:bg-slate-900 rounded-[32px] border border-dashed border-slate-200 dark:border-slate-800 p-8 shadow-sm">
            <div className="w-14 h-14 bg-slate-50 dark:bg-slate-850 border border-slate-150 dark:border-slate-800 text-slate-300 dark:text-slate-700 rounded-2xl flex items-center justify-center">
              <MessageSquare size={24} />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800 dark:text-white">Active Forums Clear</p>
              <p className="text-xs text-slate-400 mt-1 max-w-xs leading-relaxed">No threads reported yet. Initiate the first campus discussion above!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
