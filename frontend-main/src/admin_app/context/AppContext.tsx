import React, { createContext, useContext, useState, ReactNode } from 'react';

// Types
export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  class: string;
  grade: string;
  feeStatus: 'Paid' | 'Pending' | 'Partial';
  pendingAmount?: number;
  totalFees: number;
  paidAmount: number;
  contact: string;
  email: string;
}

export interface Faculty {
  id: string;
  name: string;
  subject: string;
  class: string;
  contact: string;
  email: string;
  joiningDate: string;
}

export interface Subject {
  id: string;
  name: string;
  class: string;
  teacher: string;
  description: string;
  notes: string[];
  assignments: string[];
  videos: Video[];
}

export interface Video {
  id: string;
  title: string;
  url: string;
  thumbnail: string;
}

export interface BusFee {
  id: string;
  studentName: string;
  rollNumber: string;
  class: string;
  route: string;
  amount: number;
  status: 'Paid' | 'Pending';
  dueDate: string;
}

export interface Staff {
  id: string;
  name: string;
  role: string;
  contact: string;
  email: string;
  joiningDate: string;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Activity {
  id: string;
  description: string;
  timestamp: string;
  module: string;
  link: string;
}

interface AppContextType {
  students: Student[];
  faculty: Faculty[];
  subjects: Subject[];
  busFees: BusFee[];
  staff: Staff[];
  notifications: Notification[];
  activities: Activity[];
  addStudent: (student: Student) => void;
  addFaculty: (faculty: Faculty) => void;
  addSubject: (subject: Subject) => void;
  updateSubject: (id: string, subject: Partial<Subject>) => void;
  addStaff: (staff: Staff) => void;
  updateStaff: (id: string, staff: Partial<Staff>) => void;
  deleteStaff: (id: string) => void;
  addNotification: (notification: Notification) => void;
  markNotificationAsRead: (id: string) => void;
  addActivity: (activity: Activity) => void;
  updateBusFee: (id: string, status: 'Paid' | 'Pending') => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

// Mock Data
const mockStudents: Student[] = [
  { id: '1', name: 'Aarav Sharma', rollNumber: 'STU001', class: '10th A', grade: 'A+', feeStatus: 'Paid', totalFees: 50000, paidAmount: 50000, contact: '9876543210', email: 'aarav@school.com' },
  { id: '2', name: 'Ananya Patel', rollNumber: 'STU002', class: '10th A', grade: 'A', feeStatus: 'Pending', pendingAmount: 20000, totalFees: 50000, paidAmount: 30000, contact: '9876543211', email: 'ananya@school.com' },
  { id: '3', name: 'Rohan Kumar', rollNumber: 'STU003', class: '9th B', grade: 'B+', feeStatus: 'Paid', totalFees: 48000, paidAmount: 48000, contact: '9876543212', email: 'rohan@school.com' },
  { id: '4', name: 'Priya Singh', rollNumber: 'STU004', class: '10th B', grade: 'A', feeStatus: 'Partial', pendingAmount: 15000, totalFees: 50000, paidAmount: 35000, contact: '9876543213', email: 'priya@school.com' },
  { id: '5', name: 'Arjun Reddy', rollNumber: 'STU005', class: '9th A', grade: 'A+', feeStatus: 'Paid', totalFees: 48000, paidAmount: 48000, contact: '9876543214', email: 'arjun@school.com' },
  { id: '6', name: 'Diya Mehta', rollNumber: 'STU006', class: '10th A', grade: 'B', feeStatus: 'Pending', pendingAmount: 50000, totalFees: 50000, paidAmount: 0, contact: '9876543215', email: 'diya@school.com' },
  { id: '7', name: 'Kabir Joshi', rollNumber: 'STU007', class: '8th C', grade: 'A', feeStatus: 'Paid', totalFees: 45000, paidAmount: 45000, contact: '9876543216', email: 'kabir@school.com' },
  { id: '8', name: 'Isha Gupta', rollNumber: 'STU008', class: '9th B', grade: 'A+', feeStatus: 'Paid', totalFees: 48000, paidAmount: 48000, contact: '9876543217', email: 'isha@school.com' },
  { id: '9', name: 'Aditya Verma', rollNumber: 'STU009', class: '10th B', grade: 'B+', feeStatus: 'Partial', pendingAmount: 10000, totalFees: 50000, paidAmount: 40000, contact: '9876543218', email: 'aditya@school.com' },
  { id: '10', name: 'Saanvi Nair', rollNumber: 'STU010', class: '8th A', grade: 'A', feeStatus: 'Paid', totalFees: 45000, paidAmount: 45000, contact: '9876543219', email: 'saanvi@school.com' },
];

const mockFaculty: Faculty[] = [
  { id: '1', name: 'Dr. Ramesh Kumar', subject: 'Mathematics', class: '10th A, 10th B', contact: '9876501234', email: 'ramesh@school.com', joiningDate: '2020-06-01' },
  { id: '2', name: 'Mrs. Sunita Desai', subject: 'English', class: '9th A, 9th B', contact: '9876501235', email: 'sunita@school.com', joiningDate: '2019-07-15' },
  { id: '3', name: 'Mr. Vikram Singh', subject: 'Science', class: '10th A, 9th A', contact: '9876501236', email: 'vikram@school.com', joiningDate: '2021-04-10' },
  { id: '4', name: 'Ms. Anjali Nair', subject: 'Social Studies', class: '8th A, 8th C', contact: '9876501237', email: 'anjali@school.com', joiningDate: '2018-08-20' },
  { id: '5', name: 'Mr. Rajesh Iyer', subject: 'Hindi', class: '9th B, 10th B', contact: '9876501238', email: 'rajesh@school.com', joiningDate: '2022-01-05' },
];

const mockSubjects: Subject[] = [
  {
    id: '1',
    name: 'Mathematics',
    class: '10th A',
    teacher: 'Dr. Ramesh Kumar',
    description: 'Advanced mathematics covering algebra, geometry, trigonometry, and calculus basics.',
    notes: ['Chapter 1: Real Numbers', 'Chapter 2: Polynomials', 'Chapter 3: Linear Equations'],
    assignments: ['Assignment 1: Quadratic Equations', 'Assignment 2: Coordinate Geometry'],
    videos: [
      { id: 'v1', title: 'Introduction to Algebra', url: 'dQw4w9WgXcQ', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { id: 'v2', title: 'Geometry Fundamentals', url: 'dQw4w9WgXcQ', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
    ],
  },
  {
    id: '2',
    name: 'English',
    class: '9th A',
    teacher: 'Mrs. Sunita Desai',
    description: 'English literature and language focusing on grammar, comprehension, and creative writing.',
    notes: ['Chapter 1: The Road Not Taken', 'Chapter 2: Wind', 'Grammar: Tenses'],
    assignments: ['Essay Writing', 'Poem Analysis'],
    videos: [
      { id: 'v3', title: 'Poetry Analysis Techniques', url: 'dQw4w9WgXcQ', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
    ],
  },
  {
    id: '3',
    name: 'Science',
    class: '10th A',
    teacher: 'Mr. Vikram Singh',
    description: 'Physical, Chemical, and Biological sciences with practical experiments.',
    notes: ['Physics: Motion', 'Chemistry: Chemical Reactions', 'Biology: Life Processes'],
    assignments: ['Lab Report: Chemical Reactions', 'Project: Renewable Energy'],
    videos: [
      { id: 'v4', title: 'Newton\'s Laws of Motion', url: 'dQw4w9WgXcQ', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
      { id: 'v5', title: 'Photosynthesis Explained', url: 'dQw4w9WgXcQ', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg' },
    ],
  },
];

const mockBusFees: BusFee[] = [
  { id: '1', studentName: 'Aarav Sharma', rollNumber: 'STU001', class: '10th A', route: 'Route A - North', amount: 5000, status: 'Paid', dueDate: '2026-02-15' },
  { id: '2', studentName: 'Ananya Patel', rollNumber: 'STU002', class: '10th A', route: 'Route B - South', amount: 5000, status: 'Pending', dueDate: '2026-02-15' },
  { id: '3', studentName: 'Rohan Kumar', rollNumber: 'STU003', class: '9th B', route: 'Route A - North', amount: 4800, status: 'Paid', dueDate: '2026-02-15' },
  { id: '4', studentName: 'Priya Singh', rollNumber: 'STU004', class: '10th B', route: 'Route C - East', amount: 5000, status: 'Pending', dueDate: '2026-02-15' },
  { id: '5', studentName: 'Arjun Reddy', rollNumber: 'STU005', class: '9th A', route: 'Route D - West', amount: 4800, status: 'Paid', dueDate: '2026-02-15' },
];

const mockStaff: Staff[] = [
  { id: '1', name: 'Mr. Suresh Menon', role: 'Accountant', contact: '9876502345', email: 'suresh@school.com', joiningDate: '2018-05-10' },
  { id: '2', name: 'Mrs. Lakshmi Iyer', role: 'Office Assistant', contact: '9876502346', email: 'lakshmi@school.com', joiningDate: '2019-03-15' },
  { id: '3', name: 'Mr. Karthik Rao', role: 'Lab Assistant', contact: '9876502347', email: 'karthik@school.com', joiningDate: '2020-07-20' },
];

const mockNotifications: Notification[] = [
  { id: '1', title: 'New Student Enrolled', message: 'Aarav Sharma has been enrolled in 10th A', timestamp: '2026-02-08 10:30 AM', read: false, type: 'info' },
  { id: '2', title: 'Fee Payment Received', message: 'Payment of ₹50,000 received from Rohan Kumar', timestamp: '2026-02-08 09:15 AM', read: false, type: 'success' },
  { id: '3', title: 'Pending Bus Fees', message: '5 students have pending bus fees', timestamp: '2026-02-07 04:00 PM', read: true, type: 'warning' },
  { id: '4', title: 'Result Published', message: '10th A results have been published', timestamp: '2026-02-07 02:30 PM', read: true, type: 'success' },
  { id: '5', title: 'Staff Leave Request', message: 'Mr. Vikram Singh requested leave for 10th Feb', timestamp: '2026-02-07 11:00 AM', read: false, type: 'info' },
];

const mockActivities: Activity[] = [
  { id: '1', description: 'Student Aarav Sharma enrolled in 10th A', timestamp: '2026-02-08 10:30 AM', module: 'Students', link: '/students' },
  { id: '2', description: 'Fee payment of ₹50,000 received from Rohan Kumar', timestamp: '2026-02-08 09:15 AM', module: 'Fees', link: '/fees' },
  { id: '3', description: 'New subject "Advanced Physics" added for 10th B', timestamp: '2026-02-07 05:00 PM', module: 'Subjects', link: '/subjects' },
  { id: '4', description: 'Faculty member Dr. Ramesh Kumar updated attendance', timestamp: '2026-02-07 03:45 PM', module: 'Faculty', link: '/faculty' },
  { id: '5', description: 'Bus fees report generated for January 2026', timestamp: '2026-02-07 02:00 PM', module: 'Bus Fees', link: '/bus-fees' },
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [students, setStudents] = useState<Student[]>(mockStudents);
  const [faculty, setFaculty] = useState<Faculty[]>(mockFaculty);
  const [subjects, setSubjects] = useState<Subject[]>(mockSubjects);
  const [busFees, setBusFees] = useState<BusFee[]>(mockBusFees);
  const [staff, setStaff] = useState<Staff[]>(mockStaff);
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications);
  const [activities, setActivities] = useState<Activity[]>(mockActivities);

  const addStudent = (student: Student) => {
    setStudents([...students, student]);
    addActivity({
      id: Date.now().toString(),
      description: `Student ${student.name} enrolled in ${student.class}`,
      timestamp: new Date().toLocaleString('en-IN'),
      module: 'Students',
      link: '/students',
    });
  };

  const addFaculty = (newFaculty: Faculty) => {
    setFaculty([...faculty, newFaculty]);
    addActivity({
      id: Date.now().toString(),
      description: `Faculty ${newFaculty.name} added for ${newFaculty.subject}`,
      timestamp: new Date().toLocaleString('en-IN'),
      module: 'Faculty',
      link: '/faculty',
    });
  };

  const addSubject = (subject: Subject) => {
    setSubjects([...subjects, subject]);
    addActivity({
      id: Date.now().toString(),
      description: `New subject "${subject.name}" added for ${subject.class}`,
      timestamp: new Date().toLocaleString('en-IN'),
      module: 'Subjects',
      link: '/subjects',
    });
  };

  const updateSubject = (id: string, updatedSubject: Partial<Subject>) => {
    setSubjects(subjects.map(s => s.id === id ? { ...s, ...updatedSubject } : s));
  };

  const addStaff = (newStaff: Staff) => {
    setStaff([...staff, newStaff]);
    addActivity({
      id: Date.now().toString(),
      description: `Staff ${newStaff.name} added as ${newStaff.role}`,
      timestamp: new Date().toLocaleString('en-IN'),
      module: 'Office Admin',
      link: '/office-admin',
    });
  };

  const updateStaff = (id: string, updatedStaff: Partial<Staff>) => {
    setStaff(staff.map(s => s.id === id ? { ...s, ...updatedStaff } : s));
  };

  const deleteStaff = (id: string) => {
    setStaff(staff.filter(s => s.id !== id));
  };

  const addNotification = (notification: Notification) => {
    setNotifications([notification, ...notifications]);
  };

  const markNotificationAsRead = (id: string) => {
    setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
  };

  const addActivity = (activity: Activity) => {
    setActivities([activity, ...activities]);
  };

  const updateBusFee = (id: string, status: 'Paid' | 'Pending') => {
    setBusFees(busFees.map(bf => bf.id === id ? { ...bf, status } : bf));
  };

  return (
    <AppContext.Provider value={{
      students,
      faculty,
      subjects,
      busFees,
      staff,
      notifications,
      activities,
      addStudent,
      addFaculty,
      addSubject,
      updateSubject,
      addStaff,
      updateStaff,
      deleteStaff,
      addNotification,
      markNotificationAsRead,
      addActivity,
      updateBusFee,
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within AppProvider');
  }
  return context;
};
