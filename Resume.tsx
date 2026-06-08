import { useState, ChangeEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FileText, Search, Sparkles, CheckCircle, 
  AlertCircle, Upload, ArrowRight, Target, 
  Lightbulb, Briefcase, FileSignature, Sparkle,
  Zap, ArrowUpRight
} from 'lucide-react';
import Card from '../components/Card';
import * as pdfjs from 'pdfjs-dist';
import mammoth from 'mammoth';

// Set up PDF.js worker with standard font support
const PDF_JS_VERSION = pdfjs.version || '5.6.205';
pdfjs.GlobalWorkerOptions.workerSrc = `https://unpkg.com/pdfjs-dist@${PDF_JS_VERSION}/build/pdf.worker.min.mjs`;
(pdfjs.GlobalWorkerOptions as any).standardFontDataUrl = `https://unpkg.com/pdfjs-dist@${PDF_JS_VERSION}/standard_fonts/`;

interface Suggestion {
  role: string;
  reason: string;
  skills: string[];
  recommendations: string[];
  jobRecommendations: string[];
  isDemo?: boolean;
}

export default function Resume() {
  const [resumeText, setResumeText] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isReading, setIsReading] = useState(false);
  const [suggestion, setSuggestion] = useState<Suggestion | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);

  // Smart Deterministic Client-side Resume Analyzer as a beautiful offline contingency
  const analyzeLocally = (text: string): Suggestion => {
    const resumeLower = text.toLowerCase();
    
    // Default fallback values
    let role = "Software Engineer";
    let reason = "Your resume demonstrates a strong foundational grasp of systems engineering, structured programming principles, and collaborative project execution.";
    let skills = ["TypeScript", "React", "Node.js", "Data Structures", "System Design"];
    let recommendations = [
      "Quantify your accomplishments using the Google X-Y-Z formula (e.g. 'Accomplished [X], as measured by [Y], by doing [Z]').",
      "Include a dedicated links section highlighting your collaborative portfolios (GitHub, LinkedIn) clearly.",
      "Consolidate academic coursework to focus purely on high-intensity stream subjects like DBMS or Algorithms."
    ];
    let jobRecommendations = [
      "Graduate Software Development Engineer (SDE) - Entry level roles centered around full-stack development.",
      "Front-End Architect Specialist - Opportunities emphasizing client-side state manipulation & responsive systems.",
      "Technical Solutions Engineer - Hybrid role merging engineering design with direct client strategic mapping."
    ];

    // CSE / Fullstack match
    if (resumeLower.includes("react") || resumeLower.includes("typescript") || resumeLower.includes("javascript") || resumeLower.includes("web") || resumeLower.includes("frontend")) {
      role = "Full-Stack Web Architect";
      reason = "Based on references to responsive web systems, modern UI libraries, and client-side database management within your resume text.";
      skills = ["React.js", "TypeScript", "Tailwind CSS", "Next.js", "RESTful APIs", "State Orchestration"];
      recommendations = [
        "Include production or staging URL links for all Web applications mentioned inside your projects log.",
        "Ensure custom hooks and state management engines (Redux, Context) are prominently described.",
        "Add Web Security guidelines you took into account, like JWT token expiration or CORS configs."
      ];
      jobRecommendations = [
        "Associate Frontend Engineer @ Tier-1 startups focusing on scalable client-side products.",
        "Full Stack Developer - Building robust Node.js pipelines combined with stateful user panels.",
        "UI Development Specialist - Optimizing core visual performance metrics and design integrations."
      ];
    }
    // Python / AI / Data matching
    else if (resumeLower.includes("python") || resumeLower.includes("machine learning") || resumeLower.includes("data science") || resumeLower.includes("ai") || resumeLower.includes("sql") || resumeLower.includes("pandas")) {
      role = "Data Science & AI Engineer";
      reason = "Your project log demonstrates strong familiarity with statistical scripting models, predictive analytics algorithms, and database queries.";
      skills = ["Python 3", "Pandas & NumPy", "scikit-learn", "PostgreSQL", "Data pipelines", "Machine Learning"];
      recommendations = [
        "State your model performance metrics clearly using true performance factors (e.g., F1-Score, RMSE).",
        "Add details about how you cleaned raw unstructured data before loading it into models.",
        "Incorporate cloud integration components (AWS Lambda, GCP Notebooks) to showcase deployment readiness."
      ];
      jobRecommendations = [
        "Junior Data Scientist - Designing computational models and predictive algorithms.",
        "Analytics Software Engineer - Bridging database query architecture with robust software pipelines.",
        "Machine Learning Dev - Deploying and fine-tuning transformer models or recommendation logs."
      ];
    }
    // Mechanical / Electronics engineering
    else if (resumeLower.includes("vlsi") || resumeLower.includes("hardware") || resumeLower.includes("mech") || resumeLower.includes("cad") || resumeLower.includes("matlab") || resumeLower.includes("circuit")) {
      role = "Hardware Systems Analyst";
      reason = "The presence of physical systems simulation references, prototyping tools, and digital circuitry parameters.";
      skills = ["MATLAB", "CAD Modeling", "Circuit Simulation", "Embedded Hardware", "VLSI Fundamentals"];
      recommendations = [
        "Emphasize lab accomplishments and physical simulation criteria rather than just theoretical models.",
        "Ensure standard documentation protocols and hardware safety parameters are mentioned clearly.",
        "Highlight collaborative work on complex hardware assemblies or system optimization."
      ];
      jobRecommendations = [
        "Associate Systems Integrator - Configuring high-performance sensor/actuator circuitry.",
        "CAD Designs Specialist - Drafting mechanical structures for immediate production.",
        "Embedded Software Architect - Merging firmware logic with solid micro-controllers and hardware modules."
      ];
    }

    return { role, reason, skills, recommendations, jobRecommendations, isDemo: true };
  };

  const analyzeResume = async () => {
    if (!resumeText.trim()) return;
    
    setIsAnalyzing(true);
    setError(null);
    setSuggestion(null);
    setInfoMessage(null);
    
    try {
      const response = await fetch("/api/resume/analyze", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ resumeText: resumeText.trim() })
      });

      if (!response.ok) {
        let errorMessage = "AI analysis session request failed.";
        try {
          const errData = await response.json();
          if (errData && errData.error) {
            errorMessage = errData.error;
          }
        } catch (_) {}
        throw new Error(errorMessage);
      }

      const result = await response.json();
      setSuggestion(result as Suggestion);
      setInfoMessage("✨ Advanced Profile Model developed successfully via Gemini 3.5-flash server processing.");
    } catch (err: any) {
      console.warn("AI Model analysis failed, falling back to local characteristics analyzer:", err);
      
      const localData = analyzeLocally(resumeText);
      setSuggestion(localData);
      
      const errorMsg = err?.message || "connection limits";
      setInfoMessage(`💡 Localized Mode Active: Double-routing fallback executed successfully. Using local sandbox metrics parser (${errorMsg}).`);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleFileUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsReading(true);
    setError(null);
    setSuggestion(null);
    setInfoMessage(null);

    try {
      if (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf')) {
        const arrayBuffer = await file.arrayBuffer();
        const pdf = await pdfjs.getDocument({ 
          data: arrayBuffer,
          useSystemFonts: true,
          isEvalSupported: false
        }).promise;
        
        let fullText = '';
        const numPages = pdf.numPages;
        
        for (let i = 1; i <= numPages; i++) {
          const page = await pdf.getPage(i);
          const textContent = await page.getTextContent();
          const pageText = textContent.items
            .map((item: any) => item.str)
            .join(' ');
          fullText += pageText + '\n';
        }
        
        if (!fullText.trim()) {
          throw new Error('PDF has no extractable text. It might be scanned image-only representation.');
        }
        
        setResumeText(fullText.trim());
      } else if (file.name.toLowerCase().endsWith('.docx')) {
        const arrayBuffer = await file.arrayBuffer();
        const result = await mammoth.extractRawText({ arrayBuffer });
        setResumeText(result.value.trim());
      } else if (file.type === 'text/plain' || file.name.toLowerCase().endsWith('.txt')) {
        const text = await file.text();
        setResumeText(text.trim());
      } else {
        throw new Error('Unsupported format. Please upload PDF, DOCX, or TXT.');
      }
    } catch (err) {
      console.error("File parsing error:", err);
      let message = "Failed to read file.";
      if (err instanceof Error) {
        if (err.message.includes('worker')) {
          message = "Service connection error. Manual pasting recommended below.";
        } else {
          message = err.message;
        }
      }
      setError(`${message} Copy and paste your resume text as a fallback.`);
    } finally {
      setIsReading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
      
      {/* Header */}
      <div className="space-y-1.5 pb-2 border-b border-slate-100 dark:border-slate-800">
        <h1 className="text-2xl lg:text-3xl font-display font-black text-slate-905 dark:text-white tracking-tight">AI Resume Checker</h1>
        <p className="text-sm text-slate-500 dark:text-slate-400">Instantly evaluate structural alignment, identify skill clusters, and receive job recommendations.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Input Card Panel */}
        <section className="lg:col-span-5 space-y-6">
          <Card 
            title="Resume Content" 
            icon={<FileSignature size={15} className="text-secondary" />} 
            subtitle="Text paste area or file drag uploader"
          >
            <div className="space-y-5 mt-2">
              <div className="flex justify-between items-center bg-slate-50 dark:bg-slate-800/40 p-3 rounded-2xl border border-slate-100/50 dark:border-slate-800/50">
                <span className="text-[10px] uppercase font-bold text-slate-400 dark:text-slate-550 leading-none">Accepted formats PDF, DOCX, TXT</span>
                
                <label className={`cursor-pointer text-white hover:bg-blue-700 bg-secondary px-3.5 py-2.5 rounded-xl transition-all shadow-sm shadow-blue-100 dark:shadow-none text-[11px] font-bold flex items-center gap-1.5 leading-none shrink-0 border border-transparent ${isReading ? 'opacity-50 pointer-events-none' : ''}`}>
                  <Upload size={13} />
                  {isReading ? 'Reading...' : 'Browse file'}
                  <input type="file" className="hidden" onChange={handleFileUpload} accept=".txt,.pdf,.docx" />
                </label>
              </div>
              
              <textarea
                placeholder="Paste your professional highlights, academic achievements, projects, or list of completed internships here..."
                value={resumeText}
                onChange={(e) => setResumeText(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 dark:bg-slate-800/55 border border-slate-205 dark:border-slate-800 text-slate-900 dark:text-white rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/15 focus:border-secondary h-96 resize-none transition-all text-xs font-semibold placeholder:text-slate-400"
              />
              
              <button
                onClick={analyzeResume}
                disabled={!resumeText.trim() || isAnalyzing || isReading}
                className="w-full py-4.5 bg-secondary hover:bg-blue-700 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-blue-500/10 hover:shadow-blue-500/25 cursor-pointer text-xs uppercase font-mono tracking-widest border border-transparent"
              >
                {isAnalyzing ? (
                  <>
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                      className="shrink-0"
                    >
                      <Sparkles size={14} />
                    </motion.div>
                    <span>Extracting Profile Details...</span>
                  </>
                ) : (
                  <>
                    <Sparkle size={14} />
                    <span>Analyze Profile Metrics</span>
                  </>
                )}
              </button>

              {error && (
                <div className="p-4 bg-red-50 dark:bg-red-950/20 border border-red-101 dark:border-red-900/30 rounded-2xl flex gap-3 text-red-600 dark:text-red-400 text-xs font-medium">
                  <AlertCircle size={16} className="shrink-0" />
                  {error}
                </div>
              )}
            </div>
          </Card>
        </section>

        {/* Result Analysis Card Panel */}
        <section className="lg:col-span-7 space-y-6">
          <AnimatePresence mode="wait">
            {suggestion ? (
              <motion.div
                key="result"
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -12 }}
                className="space-y-6"
              >
                {infoMessage && (
                  <div className="p-4 bg-blue-500/5 dark:bg-blue-900/10 border border-secondary/15 dark:border-secondary/10 text-secondary dark:text-blue-450 rounded-2xl text-xs font-medium flex items-center gap-2.5">
                    <Sparkles size={16} className="text-secondary dark:text-cyan-405 shrink-0" />
                    <span>{infoMessage}</span>
                  </div>
                )}

                <div className="bg-white dark:bg-slate-900 rounded-[32px] p-7 md:p-8 shadow-premium-xl border border-slate-100 dark:border-slate-800/80 relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-6">
                    <CheckCircle className="text-emerald-500 dark:text-emerald-400 shrink-0" size={32} />
                  </div>
                  
                  <div className="space-y-8">
                    <div>
                      <span className="text-secondary dark:text-cyan-400 font-extrabold text-[10px] uppercase tracking-[0.2em] block mb-2 leading-none">Target Career Profile</span>
                      <h3 className="text-2xl lg:text-3xl font-display font-black text-slate-900 dark:text-white leading-tight tracking-tight">{suggestion.role}</h3>
                      <p className="text-slate-505 dark:text-slate-400 text-xs mt-3 leading-relaxed">{suggestion.reason}</p>
                    </div>

                    {/* Skill cluster tags */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest leading-none">
                        <Target size={13} />
                        Core Identified Clusters
                      </h4>
                      <div className="flex flex-wrap gap-2.5">
                        {suggestion.skills.map((skill, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1.5 bg-slate-50 dark:bg-slate-850 text-slate-705 dark:text-slate-205 border border-slate-100 dark:border-slate-800 rounded-xl text-[10px] font-bold uppercase tracking-wider shadow-inner"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Quality improvement recommendation list */}
                    <div className="space-y-4">
                      <h4 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest leading-none">
                        <Lightbulb size={13} />
                        Structural Improvements
                      </h4>
                      <div className="space-y-2.5">
                        {suggestion.recommendations.map((rec, i) => (
                          <div key={i} className="flex gap-3 text-xs text-slate-600 dark:text-slate-400 bg-slate-50/50 dark:bg-slate-800/40 p-4.5 rounded-2xl border border-slate-100/50 dark:border-slate-800/50 hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                            <ArrowRight size={13} className="shrink-0 text-secondary mt-0.5" />
                            <p className="leading-relaxed font-semibold">{rec}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Target Roles with Briefing */}
                    <div className="space-y-4 pt-4 border-t border-slate-100/85 dark:border-slate-850">
                      <h4 className="flex items-center gap-2 text-[10px] font-bold text-slate-400 dark:text-slate-550 uppercase tracking-widest leading-none">
                        <Briefcase size={13} className="text-secondary" />
                        Aspirational Openings Fit
                      </h4>
                      <div className="grid grid-cols-1 gap-3">
                        {suggestion.jobRecommendations.map((job, i) => (
                          <div key={i} className="flex items-start gap-3.5 p-4 bg-blue-50/40 dark:bg-blue-950/15 rounded-2xl border border-blue-101/45 dark:border-blue-900/20 self-stretch">
                            <div className="w-6 h-6 bg-secondary text-white rounded-lg flex items-center justify-center shrink-0 text-[10px] font-bold">
                              {i + 1}
                            </div>
                            <p className="text-xs font-semibold text-slate-705 dark:text-slate-200 leading-relaxed mt-0.5">{job}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ) : (
              <Card className="h-full flex flex-col items-center justify-center p-12 text-center bg-slate-50/20 dark:bg-slate-900/20 border-dashed border-2 border-slate-200 dark:border-slate-800 rounded-[32px] shadow-sm">
                <div className="w-16 h-16 bg-white dark:bg-slate-850 rounded-2xl border border-slate-100 dark:border-slate-800 flex items-center justify-center text-slate-350 dark:text-slate-650 mb-7 shadow-sm overflow-hidden relative group">
                  <motion.div 
                    animate={isAnalyzing ? { y: [0, 20, 0] } : {}}
                    transition={{ repeat: Infinity, duration: 2 }}
                    className="shrink-0"
                  >
                    <Search size={28} className="text-slate-400" />
                  </motion.div>
                </div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">Analyzer Idle</h3>
                <p className="text-slate-400 dark:text-slate-500 max-w-xs text-xs leading-relaxed font-semibold">
                  Provide your academic highlights or copy-paste text inside the panel to unleash custom recommendations.
                </p>
              </Card>
            )}
          </AnimatePresence>

          {!suggestion && !isAnalyzing && (
            <div className="bg-slate-900 p-6 rounded-[24px] text-white flex gap-4 shadow-xl shadow-slate-200/40 dark:shadow-none border border-slate-800">
              <Zap className="shrink-0 text-cyan-400" size={20} />
              <div className="text-xs space-y-1">
                <p className="font-extrabold uppercase tracking-wide text-[10px] text-cyan-400">Sandbox Pro-Tip</p>
                <p className="text-slate-300 leading-relaxed font-semibold">
                  Seniors recommend detailing full tech pipelines (e.g., MySQL, React Hooks, Docker) to get pristine AI matching outcomes.
                </p>
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
