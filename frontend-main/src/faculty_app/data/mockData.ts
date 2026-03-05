export interface Student {
  id: number;
  rollNo: string;
  name: string;
  class: string;
  grade: string;
}

export interface Subject {
  id: number;
  name: string;
  code: string;
  grade: string;
}

export interface StudyMaterial {
  id: number;
  subject: string;
  fileName: string;
  uploadDate: string;
  fileType: string;
}

export interface Assignment {
  id: number;
  title: string;
  subject: string;
  uploadDate: string;
  dueDate: string;
  status: 'Active' | 'Expired' | 'Graded';
  submissions: number;
  totalStudents: number;
}

export interface MarksRecord {
  id: number;
  rollNo: string;
  studentName: string;
  subject: string;
  marks: number;
  maxMarks: number;
}

export interface AttendanceRecord {
  id: number;
  rollNo: string;
  studentName: string;
  status: 'present' | 'absent';
}

export interface BusFees {
  id: number;
  rollNo: string;
  studentName: string;
  status: 'Paid' | 'Unpaid';
  amount: number;
  paymentDate?: string;
  dueDate: string;
}

// Mock Students Data
export const students: Student[] = [
  { id: 1, rollNo: 'S001', name: 'Aarav Kumar', class: 'Section A', grade: 'Grade 10' },
  { id: 2, rollNo: 'S002', name: 'Priya Sharma', class: 'Section A', grade: 'Grade 10' },
  { id: 3, rollNo: 'S003', name: 'Rohan Patel', class: 'Section A', grade: 'Grade 10' },
  { id: 4, rollNo: 'S004', name: 'Ananya Singh', class: 'Section B', grade: 'Grade 10' },
  { id: 5, rollNo: 'S005', name: 'Arjun Reddy', class: 'Section B', grade: 'Grade 10' },
  { id: 6, rollNo: 'S006', name: 'Sneha Gupta', class: 'Section A', grade: 'Grade 9' },
  { id: 7, rollNo: 'S007', name: 'Karan Mehta', class: 'Section A', grade: 'Grade 9' },
  { id: 8, rollNo: 'S008', name: 'Divya Joshi', class: 'Section B', grade: 'Grade 9' },
  { id: 9, rollNo: 'S009', name: 'Aditya Verma', class: 'Section B', grade: 'Grade 9' },
  { id: 10, rollNo: 'S010', name: 'Neha Agarwal', class: 'Section A', grade: 'Grade 8' },
  { id: 11, rollNo: 'S011', name: 'Vikas Shah', class: 'Section A', grade: 'Grade 8' },
  { id: 12, rollNo: 'S012', name: 'Pooja Nair', class: 'Section B', grade: 'Grade 8' },
  { id: 13, rollNo: 'S013', name: 'Rahul Desai', class: 'Section A', grade: 'Grade 7' },
  { id: 14, rollNo: 'S014', name: 'Kavya Iyer', class: 'Section A', grade: 'Grade 7' },
  { id: 15, rollNo: 'S015', name: 'Siddharth Rao', class: 'Section B', grade: 'Grade 7' },
];

// Mock Subjects Data
export const subjects: Subject[] = [
  { id: 1, name: 'Mathematics', code: 'MTH101', grade: 'Grade 10' },
  { id: 2, name: 'Science', code: 'SCI101', grade: 'Grade 10' },
  { id: 3, name: 'English', code: 'ENG101', grade: 'Grade 10' },
  { id: 4, name: 'Social Studies', code: 'SST101', grade: 'Grade 10' },
  { id: 5, name: 'Information Technology', code: 'IT101', grade: 'Grade 10' },
];

// Mock Study Materials Data
export const studyMaterials: StudyMaterial[] = [
  { id: 1, subject: 'Mathematics', fileName: 'Algebra Basics.pdf', uploadDate: '2026-01-25', fileType: 'PDF' },
  { id: 2, subject: 'Science', fileName: 'Physics Laws.pptx', uploadDate: '2026-01-26', fileType: 'PPT' },
  { id: 3, subject: 'English', fileName: 'Grammar Rules.pdf', uploadDate: '2026-01-28', fileType: 'PDF' },
  { id: 4, subject: 'Social Studies', fileName: 'World History.pdf', uploadDate: '2026-01-29', fileType: 'PDF' },
  { id: 5, subject: 'Information Technology', fileName: 'Programming Basics.pdf', uploadDate: '2026-01-30', fileType: 'PDF' },
  { id: 6, subject: 'Mathematics', fileName: 'Geometry Concepts.pdf', uploadDate: '2026-01-31', fileType: 'PDF' },
  { id: 7, subject: 'Science', fileName: 'Chemistry Reactions.pdf', uploadDate: '2026-02-01', fileType: 'PDF' },
];

// Mock Assignments Data
export const assignments: Assignment[] = [
  { id: 1, title: 'Solve Math Problems', subject: 'Mathematics', uploadDate: '2026-01-20', dueDate: '2026-02-05', status: 'Active', submissions: 12, totalStudents: 15 },
  { id: 2, title: 'Science Experiment Report', subject: 'Science', uploadDate: '2026-01-22', dueDate: '2026-02-10', status: 'Active', submissions: 8, totalStudents: 15 },
  { id: 3, title: 'Write English Essay', subject: 'English', uploadDate: '2026-01-15', dueDate: '2026-01-30', status: 'Expired', submissions: 15, totalStudents: 15 },
  { id: 4, title: 'Research Social Studies Topic', subject: 'Social Studies', uploadDate: '2026-01-25', dueDate: '2026-02-08', status: 'Active', submissions: 10, totalStudents: 15 },
  { id: 5, title: 'Code Simple Program', subject: 'Information Technology', uploadDate: '2026-01-18', dueDate: '2026-02-03', status: 'Active', submissions: 14, totalStudents: 15 },
];

// Mock Marks Data
export const marksRecords: MarksRecord[] = [
  { id: 1, rollNo: 'S001', studentName: 'Aarav Kumar', subject: 'Mathematics', marks: 85, maxMarks: 100 },
  { id: 2, rollNo: 'S002', studentName: 'Priya Sharma', subject: 'Mathematics', marks: 92, maxMarks: 100 },
  { id: 3, rollNo: 'S003', studentName: 'Rohan Patel', subject: 'Mathematics', marks: 78, maxMarks: 100 },
  { id: 4, rollNo: 'S004', studentName: 'Ananya Singh', subject: 'Mathematics', marks: 88, maxMarks: 100 },
  { id: 5, rollNo: 'S005', studentName: 'Arjun Reddy', subject: 'Mathematics', marks: 76, maxMarks: 100 },
  { id: 6, rollNo: 'S001', studentName: 'Aarav Kumar', subject: 'Science', marks: 90, maxMarks: 100 },
  { id: 7, rollNo: 'S002', studentName: 'Priya Sharma', subject: 'Science', marks: 87, maxMarks: 100 },
  { id: 8, rollNo: 'S003', studentName: 'Rohan Patel', subject: 'Science', marks: 82, maxMarks: 100 },
  { id: 9, rollNo: 'S004', studentName: 'Ananya Singh', subject: 'Science', marks: 95, maxMarks: 100 },
  { id: 10, rollNo: 'S005', studentName: 'Arjun Reddy', subject: 'Science', marks: 80, maxMarks: 100 },
];

// Mock Attendance Data
export const attendanceRecords: AttendanceRecord[] = students.map(student => ({
  id: student.id,
  rollNo: student.rollNo,
  studentName: student.name,
  status: 'present' as const,
}));

// Mock Bus Fees Data
export const busFeesRecords: BusFees[] = [
  { id: 1, rollNo: 'S001', studentName: 'Aarav Kumar', status: 'Paid', amount: 5000, paymentDate: '2026-01-10', dueDate: '2026-01-05' },
  { id: 2, rollNo: 'S002', studentName: 'Priya Sharma', status: 'Paid', amount: 5000, paymentDate: '2026-01-08', dueDate: '2026-01-05' },
  { id: 3, rollNo: 'S003', studentName: 'Rohan Patel', status: 'Unpaid', amount: 5000, dueDate: '2026-01-05' },
  { id: 4, rollNo: 'S004', studentName: 'Ananya Singh', status: 'Paid', amount: 5000, paymentDate: '2026-01-12', dueDate: '2026-01-05' },
  { id: 5, rollNo: 'S005', studentName: 'Arjun Reddy', status: 'Unpaid', amount: 5000, dueDate: '2026-01-05' },
  { id: 6, rollNo: 'S006', studentName: 'Sneha Gupta', status: 'Paid', amount: 5000, paymentDate: '2026-01-15', dueDate: '2026-01-05' },
  { id: 7, rollNo: 'S007', studentName: 'Karan Mehta', status: 'Unpaid', amount: 5000, dueDate: '2026-01-05' },
  { id: 8, rollNo: 'S008', studentName: 'Divya Joshi', status: 'Paid', amount: 5000, paymentDate: '2026-01-09', dueDate: '2026-01-05' },
  { id: 9, rollNo: 'S009', studentName: 'Aditya Verma', status: 'Unpaid', amount: 5000, dueDate: '2026-01-05' },
  { id: 10, rollNo: 'S010', studentName: 'Neha Agarwal', status: 'Paid', amount: 5000, paymentDate: '2026-01-11', dueDate: '2026-01-05' },
  { id: 11, rollNo: 'S011', studentName: 'Vikas Shah', status: 'Paid', amount: 5000, paymentDate: '2026-01-13', dueDate: '2026-01-05' },
  { id: 12, rollNo: 'S012', studentName: 'Pooja Nair', status: 'Unpaid', amount: 5000, dueDate: '2026-01-05' },
  { id: 13, rollNo: 'S013', studentName: 'Rahul Desai', status: 'Paid', amount: 5000, paymentDate: '2026-01-14', dueDate: '2026-01-05' },
  { id: 14, rollNo: 'S014', studentName: 'Kavya Iyer', status: 'Unpaid', amount: 5000, dueDate: '2026-01-05' },
  { id: 15, rollNo: 'S015', studentName: 'Siddharth Rao', status: 'Paid', amount: 5000, paymentDate: '2026-01-16', dueDate: '2026-01-05' },
];

// Dashboard Statistics
export const getDashboardStats = () => ({
  totalSubjects: subjects.length,
  totalStudents: students.length,
  assignmentsUploaded: assignments.length,
  pendingBusFees: busFeesRecords.filter(f => f.status === 'Unpaid').length,
});

// Monthly Activity Data for Charts
export const monthlyActivityData = [
  { month: 'Aug', materials: 8, assignments: 5 },
  { month: 'Sep', materials: 12, assignments: 7 },
  { month: 'Oct', materials: 15, assignments: 9 },
  { month: 'Nov', materials: 10, assignments: 6 },
  { month: 'Dec', materials: 18, assignments: 8 },
  { month: 'Jan', materials: 14, assignments: 10 },
  { month: 'Feb', materials: 7, assignments: 5 },
];

// Subject-wise Average Marks
export const subjectMarksData = subjects.map(subject => {
  const subjectMarks = marksRecords.filter(m => m.subject === subject.name);
  const avgMarks = subjectMarks.length > 0
    ? Math.round(subjectMarks.reduce((sum, m) => sum + m.marks, 0) / subjectMarks.length)
    : 0;
  
  return {
    subject: subject.code,
    marks: avgMarks,
  };
});