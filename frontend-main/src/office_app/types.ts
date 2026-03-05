export interface Student {
  id: string;
  rollNo: string;
  name: string;
  department: string;
  semester: '1st' | '2nd' | '3rd' | '4th' | '5th' | '6th';
  email: string;
  attendance: number;
  status: 'Active' | 'Inactive';
}

export interface Faculty {
  id: string;
  facultyId: string;
  name: string;
  department: string;
  subject: string;
  qualification: string;
  salary: number;
  email: string;
  status: 'Active' | 'Inactive';
}

export interface FeeRecord {
  id: string;
  studentName: string;
  rollNo: string;
  department: string;
  type: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Overdue';
  date: string; // DD/MM/YYYY
}

export interface AppNotification {
  id: string;
  message: string;
  category: 'System' | 'Student' | 'Fee' | 'Faculty' | 'Event';
  timestamp: string;
  isRead: boolean;
}

export interface AdminProfile {
  name: string;
  role: string;
  email: string;
  phone: string;
  lastLogin: string;
  avatar: string;
}

export interface CampusEvent {
  id: string;
  title: string;
  category: 'Cultural' | 'Technical' | 'Sports';
  description: string;
  date: string; // DD/MM/YYYY
  status: 'Upcoming' | 'Completed';
  poster?: string;
}
