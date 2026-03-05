import { Student, Faculty, FeeRecord, AppNotification, AdminProfile, CampusEvent } from './types';

export const mockAdminProfile: AdminProfile = {
  name: 'Sarah Connor',
  role: 'Office Administrator',
  email: 'admin@nexora.edu',
  phone: '+1 (555) 123-4567',
  lastLogin: 'Today, 9:00 AM',
  avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=facearea&facepad=2&w=256&h=256&q=80'
};

export const mockNotifications: AppNotification[] = [
  { id: '1', message: 'New student John Doe registered in CS', category: 'Student', timestamp: '2 mins ago', isRead: false },
  { id: '2', message: 'Fee payment overdue for Mike Johnson', category: 'Fee', timestamp: '1 hour ago', isRead: false },
  { id: '3', message: 'Tech Fest 2024 announced', category: 'Event', timestamp: '3 hours ago', isRead: true },
  { id: '4', message: 'System maintenance scheduled for Sunday', category: 'System', timestamp: '1 day ago', isRead: true },
];

export const mockStudents: Student[] = [
  { id: '1', rollNo: 'CS-24-001', name: 'John Doe', department: 'CS', semester: '1st', email: 'john@nexora.edu', attendance: 85, status: 'Active' },
  { id: '2', rollNo: 'CS-23-045', name: 'Jane Smith', department: 'CS', semester: '3rd', email: 'jane@nexora.edu', attendance: 92, status: 'Active' },
  { id: '3', rollNo: 'EE-22-012', name: 'Mike Johnson', department: 'EE', semester: '5th', email: 'mike@nexora.edu', attendance: 65, status: 'Inactive' },
  { id: '4', rollNo: 'ME-21-089', name: 'Sarah Williams', department: 'E&TC', semester: '6th', email: 'sarah@nexora.edu', attendance: 78, status: 'Active' },
  { id: '5', rollNo: 'CS-24-003', name: 'David Brown', department: 'CS', semester: '1st', email: 'david@nexora.edu', attendance: 45, status: 'Active' },
  { id: '6', rollNo: 'CV-23-022', name: 'Emily Davis', department: 'Civil', semester: '3rd', email: 'emily@nexora.edu', attendance: 88, status: 'Active' },
  { id: '7', rollNo: 'EE-24-005', name: 'Chris Wilson', department: 'EE', semester: '1st', email: 'chris@nexora.edu', attendance: 72, status: 'Active' },
  { id: '8', rollNo: 'IT-22-033', name: 'Robert Taylor', department: 'IT', semester: '4th', email: 'robert@nexora.edu', attendance: 60, status: 'Active' },
  { id: '9', rollNo: 'CS-21-099', name: 'Alice Cooper', department: 'CS', semester: '6th', email: 'alice@nexora.edu', attendance: 74, status: 'Active' },
  { id: '10', rollNo: 'IT-24-011', name: 'Bruce Wayne', department: 'IT', semester: '2nd', email: 'bruce@nexora.edu', attendance: 95, status: 'Active' },
];

export const mockFaculty: Faculty[] = [
  { id: '1', facultyId: 'FAC-001', name: 'Dr. Alan Grant', department: 'CS', subject: 'Data Structures', qualification: 'Ph.D.', salary: 85000, email: 'alan@nexora.edu', status: 'Active' },
  { id: '2', facultyId: 'FAC-002', name: 'Dr. Ellie Sattler', department: 'E&TC', subject: 'Digital Circuits', qualification: 'Ph.D.', salary: 82000, email: 'ellie@nexora.edu', status: 'Active' },
  { id: '3', facultyId: 'FAC-003', name: 'Ian Malcolm', department: 'EE', subject: 'Thermodynamics', qualification: 'M.Tech', salary: 65000, email: 'ian@nexora.edu', status: 'Active' },
  { id: '4', facultyId: 'FAC-004', name: 'Dr. Henry Wu', department: 'Civil', subject: 'Structural Analysis', qualification: 'Ph.D.', salary: 78000, email: 'henry@nexora.edu', status: 'Inactive' },
  { id: '5', facultyId: 'FAC-005', name: 'Ray Arnold', department: 'CS', subject: 'Computer Networks', qualification: 'M.Tech', salary: 60000, email: 'ray@nexora.edu', status: 'Active' },
  { id: '6', facultyId: 'FAC-006', name: 'Dr. Laura Sorkin', department: 'IT', subject: 'Microprocessors', qualification: 'Ph.D.', salary: 80000, email: 'laura@nexora.edu', status: 'Active' },
  { id: '7', facultyId: 'FAC-007', name: 'Robert Muldoon', department: 'EE', subject: 'Machine Design', qualification: 'M.Tech', salary: 62000, email: 'muldoon@nexora.edu', status: 'Active' },
  { id: '8', facultyId: 'FAC-008', name: 'Dennis Nedry', department: 'IT', subject: 'Cyber Security', qualification: 'B.Tech', salary: 55000, email: 'dennis@nexora.edu', status: 'Inactive' },
];

export const mockFees: FeeRecord[] = [
  { id: '1', studentName: 'John Doe', rollNo: 'CS-24-001', department: 'CS', type: 'Tuition Sem 1', amount: 5000, status: 'Paid', date: '15/01/2024' },
  { id: '2', studentName: 'Jane Smith', rollNo: 'CS-23-045', department: 'CS', type: 'Tuition Sem 3', amount: 5000, status: 'Pending', date: '20/01/2024' },
  { id: '3', studentName: 'Mike Johnson', rollNo: 'EE-22-012', department: 'EE', type: 'Lab Fee', amount: 1500, status: 'Overdue', date: '10/12/2023' },
  { id: '4', studentName: 'Sarah Williams', rollNo: 'ME-21-089', department: 'E&TC', type: 'Tuition Sem 6', amount: 5000, status: 'Paid', date: '18/01/2024' },
  { id: '5', studentName: 'David Brown', rollNo: 'CS-24-003', department: 'CS', type: 'Library Fee', amount: 500, status: 'Paid', date: '01/02/2024' },
  { id: '6', studentName: 'Emily Davis', rollNo: 'CV-23-022', department: 'Civil', type: 'Tuition Sem 3', amount: 5000, status: 'Overdue', date: '05/11/2023' },
  { id: '7', studentName: 'Chris Wilson', rollNo: 'EE-24-005', department: 'EE', type: 'Admission Fee', amount: 2000, status: 'Paid', date: '05/01/2024' },
  { id: '8', studentName: 'Robert Taylor', rollNo: 'IT-22-033', department: 'IT', type: 'Sports Fee', amount: 1000, status: 'Pending', date: '15/02/2024' },
];

export const mockEvents: CampusEvent[] = [
  { id: '1', title: 'Annual Tech Symposium', category: 'Technical', description: 'Showcase of final year projects and hackathon.', date: '15/03/2024', status: 'Upcoming' },
  { id: '2', title: 'Inter-Department Cricket', category: 'Sports', description: 'T20 Tournament between departments.', date: '20/02/2024', status: 'Completed' },
  { id: '3', title: 'Cultural Night 2024', category: 'Cultural', description: 'Music and Dance performances by students.', date: '10/04/2024', status: 'Upcoming' },
];
