import { useState, useEffect, useRef, FormEvent } from 'react';
import { storage } from '../lib/storage';
import { Note, User } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { Search, BookOpen, Filter, Plus, FileText, Download, X, UploadCloud, GraduationCap, ArrowUpRight } from 'lucide-react';
import Card from '../components/Card';

export default function Notes() {
  const [user, setUser] = useState<User | null>(null);
  const [notes, setNotes] = useState<Note[]>([]);
  const [search, setSearch] = useState('');
  const [branchFilter, setBranchFilter] = useState('');
  const [yearFilter, setYearFilter] = useState('');
  
  // Notes Modal
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [title, setTitle] = useState('');
  const [desc, setDesc] = useState('');
  const [branch, setBranch] = useState<'CSE' | 'IT' | 'ECE' | 'MECH'>('CSE');
  const [year, setYear] = useState<'1' | '2' | '3' | '4'>('4');
  const [fileName, setFileName] = useState('');
  const [fileContent, setFileContent] = useState<string>('');
  const [fileType, setFileType] = useState<string>('');
  const [isDragOver, setIsDragOver] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setUser(storage.getCurrentUser());
    setNotes(storage.getNotes());
  }, []);

  const handleDragOver = (e: any) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = () => {
    setIsDragOver(false);
  };

  const processFile = (file: File) => {
    setFileName(file.name);
    setFileType(file.type);
    const reader = new FileReader();
    reader.onload = () => {
      setFileContent(reader.result as string);
    };
    reader.readAsDataURL(file);
  };

  const handleDrop = (e: any) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileSelect = (e: any) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const handleUploadSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!user || !title || !fileName) return;

    const newNote: Note = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description: desc,
      branch,
      year,
      authorId: user.id,
      authorName: user.name,
      fileName,
      downloadCount: 0,
      timestamp: Date.now(),
      fileContent: fileContent || undefined,
      fileType: fileType || undefined,
    };

    storage.saveNote(newNote);
    setNotes(storage.getNotes());
    
    // Clear state & close
    setTitle('');
    setDesc('');
    setFileName('');
    setFileContent('');
    setFileType('');
    setShowUploadModal(false);
  };

  const handleDownloadStub = (noteId: string) => {
    const updatedNotes = notes.map(n => {
      if (n.id === noteId) {
        return { ...n, downloadCount: n.downloadCount + 1 };
      }
      return n;
    });
    
    // Save to storage
    const note = updatedNotes.find(n => n.id === noteId);
    if (note) {
      storage.saveNote(note);
      
      // Attempt to download the real file content
      try {
        const link = document.createElement('a');
        link.download = note.fileName;
        if (note.fileContent) {
          link.href = note.fileContent;
        } else {
          // generate elegant text placeholder download representing the notes reference summary
          const fallbackText = `Campus Connect Learning Resources Network\n=========================================\n\nTitle: ${note.title}\nDepartment: ${note.branch}\nYear level: Year ${note.year}\nShared By: ${note.authorName}\nUploaded Date: ${new Date(note.timestamp).toLocaleDateString()}\n\nDescription & Study Notes:\n--------------------------\n${note.description || 'Reference materials and syllabus specifications are linked under this study module.'}\n\n=========================================\nThank you for using Campus Connect!`;
          const blob = new Blob([fallbackText], { type: 'text/plain' });
          link.href = URL.createObjectURL(blob);
        }
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      } catch (err) {
        console.error('Download execution failed:', err);
      }
    }

    setNotes(updatedNotes);
  };

  const filteredNotes = notes.filter(n => {
    const matchesSearch = n.title.toLowerCase().includes(search.toLowerCase()) || 
                         n.description.toLowerCase().includes(search.toLowerCase()) ||
                         n.fileName.toLowerCase().includes(search.toLowerCase());
    const matchesBranch = branchFilter ? n.branch === branchFilter : true;
    const matchesYear = yearFilter ? n.year === yearFilter : true;
    return matchesSearch && matchesBranch && matchesYear;
  });

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-slate-100 dark:border-slate-800">
        <div className="space-y-1">
          <h1 className="text-2xl lg:text-3xl font-display font-black text-slate-900 dark:text-white tracking-tight">Academic Resource Sharing</h1>
          <p className="text-sm text-slate-500 dark:text-slate-400">Distribute reference items, class notes manuals, exam papers, or cheat sheets safely.</p>
        </div>
        {user && (
          <button 
            onClick={() => setShowUploadModal(true)}
            className="flex items-center justify-center gap-1.5 px-6 py-3.5 bg-secondary hover:bg-blue-700 text-white rounded-2xl font-bold transition-all shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 text-xs font-mono uppercase tracking-wider cursor-pointer"
          >
            <Plus size={16} />
            Upload Document
          </button>
        )}
      </div>

      {/* Advanced Filter Rail */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="md:col-span-2 relative">
          <Search className="absolute left-4.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
          <input 
            type="text" 
            placeholder="Search resources by keyword or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-6 py-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary shadow-sm text-sm text-slate-900 dark:text-white transition-all font-medium"
          />
        </div>
        
        <select 
          value={branchFilter}
          onChange={(e) => setBranchFilter(e.target.value)}
          className="px-5 py-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary shadow-sm text-sm font-semibold text-slate-600 dark:text-slate-400 transition-all cursor-pointer"
        >
          <option value="">All Streams</option>
          <option value="CSE">Computer Science</option>
          <option value="IT">Information Tech</option>
          <option value="ECE">ECE Engineering</option>
          <option value="MECH">Mechanical Eng</option>
        </select>

        <select 
          value={yearFilter}
          onChange={(e) => setYearFilter(e.target.value)}
          className="px-5 py-3.5 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary shadow-sm text-sm font-semibold text-slate-600 dark:text-slate-400 transition-all cursor-pointer"
        >
          <option value="">All Academic Years</option>
          <option value="1">1st Year</option>
          <option value="2">2nd Year</option>
          <option value="3">3rd Year</option>
          <option value="4">4th Year</option>
        </select>
      </div>

      {/* Grid displays items */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <AnimatePresence>
          {filteredNotes.length > 0 ? (
            filteredNotes.map((note) => (
              <motion.div 
                layout
                key={note.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.35 }}
              >
                <Card className="h-full flex flex-col justify-between hover:shadow-premium-xl transition-all duration-300 relative group overflow-hidden">
                  <div>
                    <div className="flex justify-between items-start gap-4 mb-4">
                      <div className="w-11 h-11 bg-slate-50 dark:bg-slate-800 border border-slate-100 dark:border-slate-700 rounded-xl flex items-center justify-center text-slate-500 shrink-0 group-hover:bg-secondary group-hover:text-white group-hover:border-transparent transition-all shadow-sm">
                        <FileText size={20} />
                      </div>
                      
                      <div className="flex flex-col items-end gap-1 shrink-0">
                        <span className="text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-widest leading-none">
                          {note.branch}
                        </span>
                        <span className="text-[9px] font-bold text-secondary bg-blue-50 dark:bg-blue-900/35 px-2 py-0.5 rounded uppercase tracking-wider">
                          Year {note.year}
                        </span>
                      </div>
                    </div>

                    <h3 className="text-base font-bold font-display text-slate-950 dark:text-white leading-snug tracking-tight group-hover:text-secondary truncate mb-1">
                      {note.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase tracking-wide mb-3 truncate">
                      Uploaded by {note.authorName}
                    </p>
                    
                    <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed mb-6 line-clamp-3">
                      {note.description || 'No additional specifications provided for this resource.'}
                    </p>
                  </div>

                  <div className="pt-4.5 border-t border-slate-100/90 dark:border-slate-800/80 flex items-center justify-between gap-4">
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] text-slate-500 dark:text-slate-500 font-bold uppercase tracking-widest leading-none truncate">Filename</p>
                      <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate mt-1">{note.fileName}</p>
                    </div>

                    <button 
                      onClick={() => handleDownloadStub(note.id)}
                      className="px-4 py-2.5 bg-slate-900 hover:bg-black dark:bg-slate-900 dark:hover:bg-slate-800 text-white rounded-xl font-bold text-xs transition-colors flex items-center gap-1.5 shrink-0 cursor-pointer shadow-sm shadow-black/5 dark:shadow-none"
                    >
                      <Download size={12} />
                      <span>{note.downloadCount || 0}</span>
                    </button>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center bg-white dark:bg-slate-900 rounded-[32px] p-8 border border-dashed border-slate-200 dark:border-slate-800 flex flex-col items-center justify-center space-y-4 shadow-sm">
              <div className="w-14 h-14 bg-slate-50 dark:bg-slate-900 text-slate-300 dark:text-slate-700 border border-slate-200 rounded-2xl flex items-center justify-center">
                <BookOpen size={24} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-800 dark:text-white">Reference Resources Clear</p>
                <p className="text-xs text-slate-400 mt-1">No shared manuals recorded under these parameters.</p>
              </div>
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Upload document popup modal */}
      <AnimatePresence>
        {showUploadModal && (
          <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[100] flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-[32px] overflow-hidden shadow-premium-xl border border-slate-100 dark:border-slate-800"
            >
              <div className="p-6 lg:p-7 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div className="space-y-0.5">
                  <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white">Share Resource Notes</h2>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Help peers with quality references</p>
                </div>
                <button 
                  onClick={() => setShowUploadModal(false)} 
                  className="p-1 text-slate-400 hover:text-slate-700 transition-colors font-bold text-2xl leading-none"
                >
                  <X size={20} />
                </button>
              </div>
              
              <form onSubmit={handleUploadSubmit} className="p-6 lg:p-7 space-y-5">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Resource Title</label>
                  <input 
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. Operating Systems Final Cheat Sheet"
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white font-medium transition-all"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Stream Affiliation</label>
                    <select 
                      value={branch}
                      onChange={(e) => setBranch(e.target.value as any)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all font-semibold cursor-pointer"
                    >
                      <option value="CSE">CSE</option>
                      <option value="IT">IT</option>
                      <option value="ECE">ECE</option>
                      <option value="MECH">MECH</option>
                    </select>
                  </div>
                  
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Recommended Year</label>
                    <select 
                      value={year}
                      onChange={(e) => setYear(e.target.value as any)}
                      className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm text-slate-900 dark:text-white transition-all font-semibold cursor-pointer"
                    >
                      <option value="1">1st Year</option>
                      <option value="2">2nd Year</option>
                      <option value="3">3rd Year</option>
                      <option value="4">4th Year</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                  <textarea 
                    value={desc}
                    onChange={(e) => setDesc(e.target.value)}
                    placeholder="Provide details about the topics covered, syllabus specifications, or reference textbook units..."
                    rows={3}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary text-sm resize-none text-slate-900 dark:text-white font-medium transition-all"
                  />
                </div>

                {/* Drag-and-drop file uploader block */}
                <div className="space-y-1.5">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Select Documents (PDF, DOCX, TXT)</label>
                  <div 
                    onClick={() => fileInputRef.current?.click()}
                    onDragOver={handleDragOver}
                    onDragLeave={handleDragLeave}
                    onDrop={handleDrop}
                    className={`border-2 border-dashed rounded-2xl p-6 text-center cursor-pointer flex flex-col items-center justify-center space-y-3 transition-all ${
                      isDragOver 
                        ? 'bg-blue-500/10 border-secondary' 
                        : 'bg-slate-50/50 dark:bg-slate-900/50 border-slate-200 dark:border-slate-800 hover:border-slate-400 dark:hover:border-slate-700'
                    }`}
                  >
                    <UploadCloud className={`w-8 h-8 ${isDragOver ? 'text-secondary animate-bounce' : 'text-slate-400'}`} />
                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">
                      {fileName ? `File Selected: ${fileName}` : 'Drag and drop your file here, or click to browse'}
                    </p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium">Supports PDF, DOCX, TXT up to 10MB</p>
                    <input 
                      type="file" 
                      ref={fileInputRef}
                      onChange={handleFileSelect}
                      className="hidden" 
                      accept=".pdf,.docx,.txt"
                    />
                  </div>
                </div>

                <button 
                  type="submit"
                  disabled={!fileName}
                  className={`w-full py-4 rounded-2xl font-bold transition-all shadow-lg text-xs font-mono uppercase tracking-widest mt-2 cursor-pointer ${
                    fileName 
                      ? 'bg-secondary hover:bg-blue-700 text-white shadow-blue-500/10' 
                      : 'bg-slate-100 text-slate-400 border border-slate-200 dark:bg-slate-900 dark:border-slate-800 cursor-not-allowed shadow-none'
                  }`}
                >
                  Post Resource
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
