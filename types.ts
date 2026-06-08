export type UserRole = 'student' | 'senior' | 'alumni';

export interface User {
  id: string;
  email: string;
  rollNumber?: string;
  password: string;
  role: UserRole;
  name: string;
}

export interface Profile {
  userId: string;
  name: string;
  branch: 'CSE' | 'IT' | 'ECE' | 'MECH';
  year: '1' | '2' | '3' | '4';
  company?: string;
  role?: string;
  status: 'Placed' | 'Intern' | 'Searching';
}

export interface Opportunity {
  id: string;
  authorId: string;
  authorName: string;
  company: string;
  title: string;
  description: string;
  type: 'Job' | 'Internship';
  link?: string;
  timestamp: number;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  timestamp: number;
}

export interface Answer {
  id: string;
  authorId: string;
  authorName: string;
  text: string;
  timestamp: number;
}

export interface Question {
  id: string;
  authorId: string;
  authorName: string;
  title: string;
  text: string;
  answers: Answer[];
  timestamp: number;
}

export interface Attendance {
  subject: string;
  attended: number;
  total: number;
}

export interface Note {
  id: string;
  title: string;
  description: string;
  branch: 'CSE' | 'IT' | 'ECE' | 'MECH';
  year: '1' | '2' | '3' | '4';
  authorId: string;
  authorName: string;
  fileName: string;
  downloadCount: number;
  timestamp: number;
  fileContent?: string;
  fileType?: string;
}
