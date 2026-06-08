import { User, Profile, Opportunity, Message, Question, Attendance, Note } from '../types';

const KEYS = {
  USERS: 'campus_connect_users_v2',
  PROFILES: 'campus_connect_profiles_v2',
  JOBS: 'campus_connect_jobs_v2',
  MESSAGES: 'campus_connect_messages_v2',
  QUESTIONS: 'campus_connect_questions_v2',
  ATTENDANCE: 'campus_connect_attendance_v2',
  NOTES: 'campus_connect_notes_v2',
  CURRENT_USER: 'campus_connect_current_user_v2',
};

// Helper for deduplication
const uniqBy = <T>(arr: T[], key: (item: T) => string | number): T[] => {
  const seen = new Set();
  return arr.filter(item => {
    const k = key(item);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
};

export const storage = {
  getUsers: (): User[] => {
    const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    return uniqBy(users, u => u.id);
  },
  saveUser: (user: User) => {
    const users = storage.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index !== -1) {
      users[index] = user;
    } else {
      users.push(user);
    }
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },
  
  getProfiles: (): Profile[] => {
    const profiles = JSON.parse(localStorage.getItem(KEYS.PROFILES) || '[]');
    return uniqBy(profiles, p => p.userId);
  },
  saveProfile: (profile: Profile) => {
    const profiles = storage.getProfiles();
    const index = profiles.findIndex(p => p.userId === profile.userId);
    if (index !== -1) {
      profiles[index] = profile;
    } else {
      profiles.push(profile);
    }
    localStorage.setItem(KEYS.PROFILES, JSON.stringify(profiles));
  },
  
  getJobs: (): Opportunity[] => {
    const jobs = JSON.parse(localStorage.getItem(KEYS.JOBS) || '[]');
    const withCompany = jobs.map((j: any) => ({
      ...j,
      company: j.company || 'Not specified'
    }));
    return uniqBy(withCompany, j => j.id);
  },
  saveJob: (job: Opportunity) => {
    const jobs = storage.getJobs();
    const index = jobs.findIndex(j => j.id === job.id);
    if (index !== -1) {
      jobs[index] = job;
    } else {
      jobs.unshift(job);
    }
    localStorage.setItem(KEYS.JOBS, JSON.stringify(jobs));
  },
  
  getMessages: (): Message[] => {
    const messages = JSON.parse(localStorage.getItem(KEYS.MESSAGES) || '[]');
    return uniqBy(messages, m => m.id);
  },
  saveMessage: (message: Message) => {
    const messages = storage.getMessages();
    const index = messages.findIndex(m => m.id === message.id);
    if (index !== -1) {
      messages[index] = message;
    } else {
      messages.push(message);
    }
    localStorage.setItem(KEYS.MESSAGES, JSON.stringify(messages));
  },

  getQuestions: (): Question[] => {
    const questions = JSON.parse(localStorage.getItem(KEYS.QUESTIONS) || '[]');
    return uniqBy(questions, q => q.id);
  },
  saveQuestion: (question: Question) => {
    const questions = storage.getQuestions();
    const index = questions.findIndex(q => q.id === question.id);
    if (index !== -1) {
      questions[index] = question;
    } else {
      questions.unshift(question);
    }
    localStorage.setItem(KEYS.QUESTIONS, JSON.stringify(questions));
  },

  getAttendance: (): Attendance[] => JSON.parse(localStorage.getItem(KEYS.ATTENDANCE) || '[]'),
  saveAttendance: (attendance: Attendance[]) => localStorage.setItem(KEYS.ATTENDANCE, JSON.stringify(attendance)),

  getNotes: (): Note[] => {
    const notes = JSON.parse(localStorage.getItem(KEYS.NOTES) || '[]');
    return uniqBy(notes, n => n.id);
  },
  saveNote: (note: Note) => {
    const notes = storage.getNotes();
    const index = notes.findIndex(n => n.id === note.id);
    if (index !== -1) {
      notes[index] = note;
    } else {
      notes.unshift(note);
    }
    localStorage.setItem(KEYS.NOTES, JSON.stringify(notes));
  },
  
  getCurrentUser: (): User | null => JSON.parse(localStorage.getItem(KEYS.CURRENT_USER) || 'null'),
  setCurrentUser: (user: User | null) => localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(user)),
};
