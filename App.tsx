/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useState, useEffect, ReactNode } from 'react';
import { storage } from './lib/storage';
import { User } from './types';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Dashboard from './pages/Dashboard';
import Profile from './pages/Profile';
import LandingPage from './pages/LandingPage';
import Discuss from './pages/Discuss';
import Resume from './pages/Resume';
import Notes from './pages/Notes';
import Networking from './pages/Networking';
import Career from './pages/Career';
import { ThemeProvider } from './context/ThemeContext';

function AppLayout({ user, onLogout, children }: { user: User | null; onLogout: () => void; children: ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const location = useLocation();
  const isAuthPage = ['/login', '/signup', '/'].includes(location.pathname);

  if (!user || isAuthPage) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors duration-300">
        <Navbar user={user} onLogout={onLogout} />
        {children}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex transition-colors duration-300">
      <Navbar user={user} onLogout={onLogout} />
      <Sidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />
      <main className={`flex-1 transition-all duration-300 pt-24 pb-12 px-6 ${isSidebarOpen ? 'ml-64' : 'ml-20'}`}>
        <div className="max-w-7xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Initialize some demo data if empty
    const existingUsers = storage.getUsers();
    const demoSeniors = [
      { id: '1', name: 'Rahul Sharma', email: 'rahul@college.edu', password: 'password', role: 'senior' as const, rollNumber: '2020CS05' },
      { id: '2', name: 'Priya Patel', email: 'priya@college.edu', password: 'password', role: 'senior' as const, rollNumber: '2020IT12' },
      { id: '3', name: 'Amit Kumar', email: 'amit@college.edu', password: 'password', role: 'alumni' as const, rollNumber: '2019ECE03' },
    ];
    demoSeniors.forEach(u => {
      if (!existingUsers.some(eu => eu.id === u.id)) {
        storage.saveUser(u);
      }
    });
    
    const existingProfiles = storage.getProfiles();
    const demoProfiles = [
      { userId: '1', name: 'Rahul Sharma', branch: 'CSE' as const, year: '4' as const, company: 'Google', role: 'SDE Intern', status: 'Intern' as const },
      { userId: '2', name: 'Priya Patel', branch: 'IT' as const, year: '3' as const, company: 'Microsoft', role: 'Software Engineer', status: 'Placed' as const },
      { userId: '3', name: 'Amit Kumar', branch: 'ECE' as const, year: '4' as const, company: 'Intel', role: 'Hardware Engineer', status: 'Placed' as const },
    ];
    demoProfiles.forEach(p => {
      if (!existingProfiles.some(ep => ep.userId === p.userId)) {
        storage.saveProfile(p);
      }
    });

    // Initialize job postings (Careers) if empty
    const existingJobs = storage.getJobs();
    if (existingJobs.length === 0) {
      const demoJobs = [
        {
          id: 'job_1',
          authorId: '1',
          authorName: 'Rahul Sharma',
          company: 'Google',
          title: 'Software Engineering Intern (Summer 2026)',
          description: 'Opportunities open for pre-final year CSE/IT students. Required: Strong problem-solving skills in Data Structures and Algorithms (DSA), proficiency in Java or C++, and passion for scalable services. Contact me for a direct referral!',
          type: 'Internship' as const,
          link: 'https://careers.google.com',
          timestamp: Date.now() - 4 * 3600000,
        },
        {
          id: 'job_2',
          authorId: '2',
          authorName: 'Priya Patel',
          company: 'Microsoft',
          title: 'Associate Software Development Engineer (Full-Time)',
          description: 'Full-time entry-level engineering position for graduating seniors. Selected candidates will work on high-availability Azure Cloud components and global APIs. Reach out if you have experience with C# or TypeScript.',
          type: 'Job' as const,
          link: 'https://careers.microsoft.com',
          timestamp: Date.now() - 12 * 3600000,
        },
        {
          id: 'job_3',
          authorId: '3',
          authorName: 'Amit Kumar',
          company: 'Intel',
          title: 'Silicon Design & Verification Engineer',
          description: 'Full-time opportunity for ECE final year students. Working on next-generation architecture verification. Verilog, VHDL, and Digital logic system foundations are strongly preferred.',
          type: 'Job' as const,
          link: 'https://jobs.intel.com',
          timestamp: Date.now() - 24 * 3600000,
        }
      ];
      demoJobs.forEach(j => storage.saveJob(j));
    }

    // Initialize Forum questions (Discuss) if empty
    const existingQuestions = storage.getQuestions();
    if (existingQuestions.length === 0) {
      const demoQuestions = [
        {
          id: 'q_1',
          authorId: '1',
          authorName: 'Rahul Sharma',
          title: 'How should a 3rd year student start preparing for top SDE internships?',
          text: 'I have about six months left before the main internship drive begins. Should I focus strictly on solving a high volume of LeetCode, or should I spend more time building real-world full-stack projects? What lists do you recommend?',
          timestamp: Date.now() - 8 * 3600000,
          answers: [
            {
              id: 'ans_1',
              authorId: '2',
              authorName: 'Priya Patel',
              text: 'Start with NeetCode 150 or Blind 75 list to establish fundamental logic patterns. I would recommend spending 70% of your time on DSA (trees, graphs, DP, heaps) and 30% building one high-quality, fully responsive full-stack project where you can describe actual architectural trade-offs.',
              timestamp: Date.now() - 6 * 3600000,
            }
          ]
        },
        {
          id: 'q_2',
          authorId: '3',
          authorName: 'Amit Kumar',
          title: 'Are system software and OS concepts asked in core hardware roles?',
          text: 'While preparing for ASIC and Silicon VLSI profiles, do design systems teams look for standard Operating Systems and Computer Architecture knowledge during core rounds?',
          timestamp: Date.now() - 18 * 3600000,
          answers: [
            {
              id: 'ans_2',
              authorId: '1',
              authorName: 'Rahul Sharma',
              text: 'Absolutely! OS fundamentals like processes/threads, memory hierarchies, virtual addressing, caching, and semaphore locks are very frequently questioned in intermediate rounds by both Intel and Qualcomm.',
              timestamp: Date.now() - 14 * 3600000,
            }
          ]
        }
      ];
      demoQuestions.forEach(q => storage.saveQuestion(q));
    }

    // Initialize Study Notes if empty
    const existingNotes = storage.getNotes();
    if (existingNotes.length === 0) {
      const demoNotes = [
        {
          id: 'note_1',
          title: 'Distributed Systems & Cloud Architecture Revision Guide',
          description: 'Comprehensive exam revision specifications covering CAP Theorem, Paxos and Raft consensus algorithms, ZooKeeper locking patterns, MapReduce frameworks, and cloud replication topologies. Highly recommended for final-semester CSE systems.',
          branch: 'CSE' as const,
          year: '4' as const,
          authorId: '1',
          authorName: 'Rahul Sharma',
          fileName: 'Distributed_Systems_Syllabus_CheatSheet.pdf',
          downloadCount: 42,
          timestamp: Date.now() - 2 * 3600000,
        },
        {
          id: 'note_2',
          title: 'Complete Database Systems (DBMS) Normalization Guide',
          description: 'Deep-dive reference notes detailing standard normal forms (1NF, 2NF, 3NF, BCNF) with clear relational mapping examples, primary-foreign constraints, indexing strategies, and database transaction properties (ACID). Great for interview preparation!',
          branch: 'IT' as const,
          year: '3' as const,
          authorId: '2',
          authorName: 'Priya Patel',
          fileName: 'DBMS_Normalization_Interview_Notes.pdf',
          downloadCount: 87,
          timestamp: Date.now() - 5 * 3600000,
        },
        {
          id: 'note_3',
          title: 'VLSI Microcontrollers & Assembly Laboratory Notes',
          description: 'Step-by-step practical review on 8051 architectural register sets, basic machine language assembly programs, FPGA routing layout, and custom digital chip design constraints.',
          branch: 'ECE' as const,
          year: '4' as const,
          authorId: '3',
          authorName: 'Amit Kumar',
          fileName: 'VLSI_Hardware_Design_Report.pdf',
          downloadCount: 15,
          timestamp: Date.now() - 10 * 3600000,
        }
      ];
      demoNotes.forEach(n => storage.saveNote(n));
    }

    // Initialize chat messages if empty
    const existingMessages = storage.getMessages();
    if (existingMessages.length === 0) {
      const demoMessages = [
        {
          id: 'msg_1',
          senderId: '1',
          receiverId: '2',
          text: 'Hey Priya! Did Microsoft start resume shortlists for the internal software roles referral program?',
          timestamp: Date.now() - 7200000,
        },
        {
          id: 'msg_2',
          senderId: '2',
          receiverId: '1',
          text: 'Hey Rahul! Yes, the talent team started reviews today. I have already passed your roll-number details along to my manager. I will keep you posted!',
          timestamp: Date.now() - 3600000,
        }
      ];
      demoMessages.forEach(m => storage.saveMessage(m));
    }

    const currentUser = storage.getCurrentUser();
    setUser(currentUser);
    setIsReady(true);
  }, []);

  const handleLogout = () => {
    storage.setCurrentUser(null);
    setUser(null);
  };

  if (!isReady) return null;

  return (
    <ThemeProvider>
      <Router>
        <AppLayout user={user} onLogout={handleLogout}>
          <Routes>
            <Route path="/" element={!user ? <LandingPage /> : <Navigate to="/home" />} />
            <Route path="/login" element={!user ? <Login onLogin={setUser} /> : <Navigate to="/home" />} />
            <Route path="/signup" element={!user ? <Signup onLogin={setUser} /> : <Navigate to="/home" />} />
            
            {/* Authenticated Routes */}
            <Route path="/home" element={user ? <Dashboard /> : <Navigate to="/login" />} />
            <Route path="/profile" element={user ? <Profile /> : <Navigate to="/login" />} />
            <Route path="/notes" element={user ? <Notes /> : <Navigate to="/login" />} />
            <Route path="/discuss" element={user ? <Discuss /> : <Navigate to="/login" />} />
            <Route path="/networking" element={user ? <Networking /> : <Navigate to="/login" />} />
            <Route path="/career" element={user ? <Career /> : <Navigate to="/login" />} />
            <Route path="/resume" element={user ? <Resume /> : <Navigate to="/login" />} />
            
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </AppLayout>
      </Router>
    </ThemeProvider>
  );
}

