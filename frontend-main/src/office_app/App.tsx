import React, { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { Students } from './components/Students';
import { FacultyList } from './components/Faculty';
import { Fees } from './components/Fees';
import { Events } from './components/Events';
import { Settings } from './components/Settings';
import { Notifications } from './components/Notifications';
import { Profile } from './components/Profile';
import { mockStudents, mockFaculty, mockFees, mockNotifications, mockAdminProfile, mockEvents } from './data';
import { Student, Faculty, CampusEvent } from './types';
import { Toaster, toast } from 'sonner';
import { clsx } from 'clsx';

type View = 'dashboard' | 'students' | 'faculty' | 'fees' | 'events' | 'settings' | 'notifications' | 'profile';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [viewParams, setViewParams] = useState<any>({});
  
  // Data State
  const [students, setStudents] = useState(mockStudents);
  const [faculty, setFaculty] = useState(mockFaculty);
  const [fees, setFees] = useState(mockFees);
  const [notifications, setNotifications] = useState(mockNotifications);
  const [events, setEvents] = useState(mockEvents);
  const [user, setUser] = useState(mockAdminProfile);

  // Theme State with Persistence
  const [isDarkMode, setIsDarkMode] = useState(() => {
    const savedTheme = localStorage.getItem('theme');
    return savedTheme === 'dark';
  });

  useEffect(() => {
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Navigation Handler
  const handleNavigate = (view: View, params?: any) => {
    setCurrentView(view);
    if (params) {
        setViewParams(params);
    } else {
        setViewParams({});
    }
  };

  // Theme Handler
  const toggleTheme = () => {
      setIsDarkMode(prev => !prev);
  };

  // Student Handlers
  const handleAddStudent = (studentData: Omit<Student, 'id' | 'attendance'>) => {
    const newStudent = { ...studentData, id: Math.random().toString(36).substr(2, 9), attendance: 0 };
    setStudents([...students, newStudent]);
    toast.success('Student added successfully');
    
    // Add notification
    const newNotif = {
        id: Math.random().toString(36),
        message: `New student ${studentData.name} registered`,
        category: 'Student' as const,
        timestamp: 'Just now',
        isRead: false
    };
    setNotifications([newNotif, ...notifications]);
  };

  const handleEditStudent = (id: string, data: Partial<Student>) => {
    setStudents(students.map(s => s.id === id ? { ...s, ...data } : s));
    toast.success('Student updated successfully');
  };

  const handleDeleteStudent = (id: string) => {
    if (confirm('Are you sure you want to delete this student?')) {
      setStudents(students.filter(s => s.id !== id));
      toast.success('Student deleted');
    }
  };

  // Faculty Handlers
  const handleAddFaculty = (facultyData: Omit<Faculty, 'id'>) => {
    const newFaculty = { ...facultyData, id: Math.random().toString(36).substr(2, 9) };
    setFaculty([...faculty, newFaculty]);
    toast.success('Faculty member added successfully');
  };

  const handleEditFaculty = (id: string, data: Partial<Faculty>) => {
    setFaculty(faculty.map(f => f.id === id ? { ...f, ...data } : f));
    toast.success('Faculty updated successfully');
  };

  const handleDeleteFaculty = (id: string) => {
     if (confirm('Are you sure you want to delete this faculty member?')) {
      setFaculty(faculty.filter(f => f.id !== id));
      toast.success('Faculty member deleted');
     }
  };

  // Fee Handlers
  const handleUpdateFeeStatus = (id: string, status: 'Paid' | 'Pending' | 'Overdue') => {
    setFees(fees.map(f => f.id === id ? { ...f, status } : f));
    toast.success(`Fee status updated to ${status}`);
  };

  const handleDeleteFee = (id: string) => {
     if (confirm('Delete this fee record?')) {
      setFees(fees.filter(f => f.id !== id));
      toast.success('Fee record deleted');
     }
  };

  // Event Handlers
  const handleAddEvent = (eventData: Omit<CampusEvent, 'id' | 'status'>) => {
      const newEvent: CampusEvent = {
          ...eventData,
          id: Math.random().toString(36).substr(2, 9),
          status: 'Upcoming'
      };
      setEvents([newEvent, ...events]);
      toast.success('Event added successfully');
      
      const newNotif = {
        id: Math.random().toString(36),
        message: `New Event: ${eventData.title}`,
        category: 'Event' as const,
        timestamp: 'Just now',
        isRead: false
      };
      setNotifications([newNotif, ...notifications]);
  };

  const handleEditEvent = (id: string, data: Partial<CampusEvent>) => {
      setEvents(events.map(e => e.id === id ? { ...e, ...data } : e));
      toast.success('Event updated successfully');
  };

  const handleDeleteEvent = (id: string) => {
      if (confirm('Delete this event?')) {
          setEvents(events.filter(e => e.id !== id));
          toast.success('Event deleted');
      }
  };

  // Notification Handlers
  const handleMarkAsRead = (id: string) => {
      setNotifications(notifications.map(n => n.id === id ? { ...n, isRead: true } : n));
  };

  // Auth Handler
  const handleLogout = () => {
      if(confirm("Are you sure you want to logout?")) {
          toast.success("Logged out successfully");
          // In a real app, this would clear auth tokens
      }
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard 
          students={students} 
          faculty={faculty} 
          fees={fees} 
          events={events}
          onNavigate={handleNavigate} 
          onAddEvent={handleAddEvent}
        />;
      case 'students':
        return <Students 
          students={students} 
          onAdd={handleAddStudent} 
          onEdit={handleEditStudent} 
          onDelete={handleDeleteStudent} 
        />;
      case 'faculty':
        return <FacultyList 
          faculty={faculty} 
          onAdd={handleAddFaculty} 
          onEdit={handleEditFaculty} 
          onDelete={handleDeleteFaculty} 
        />;
      case 'fees':
        return <Fees 
            key={viewParams.status || 'fees'}
            fees={fees} 
            onUpdateStatus={handleUpdateFeeStatus} 
            onDelete={handleDeleteFee} 
            initialStatus={viewParams.status}
        />;
      case 'events':
          return <Events 
            events={events} 
            onAdd={handleAddEvent} 
            onEdit={handleEditEvent} 
            onDelete={handleDeleteEvent} 
          />;
      case 'settings':
        return <Settings onLogout={handleLogout} isDarkMode={isDarkMode} onToggleTheme={toggleTheme} />;
      case 'notifications':
          return <Notifications notifications={notifications} onMarkAsRead={handleMarkAsRead} />;
      case 'profile':
          return <Profile user={user} onLogout={handleLogout} />;
      default:
        return <Dashboard 
          students={students} 
          faculty={faculty} 
          fees={fees} 
          events={events}
          onNavigate={handleNavigate} 
          onAddEvent={handleAddEvent}
        />;
    }
  };

  return (
    <div className={clsx("min-h-screen transition-colors duration-200", isDarkMode ? "dark bg-slate-900" : "bg-slate-50")}>
      <div className="font-sans text-slate-900 dark:text-slate-100 selection:bg-blue-100 dark:selection:bg-blue-900 min-h-screen">
        <Toaster position="top-right" richColors theme={isDarkMode ? 'dark' : 'light'} />
        <Sidebar currentView={currentView} onViewChange={handleNavigate} user={user} />
        <div className="flex flex-col min-h-screen">
          <Header 
              title={currentView === 'dashboard' ? 'Overview' : currentView === 'events' ? 'Event Management' : currentView.charAt(0).toUpperCase() + currentView.slice(1)} 
              onNotificationClick={() => handleNavigate('notifications')}
              onProfileClick={() => handleNavigate('profile')}
              user={user}
              unreadCount={unreadCount}
          />
          <main className="ml-72 flex-1">
            {renderView()}
          </main>
        </div>
      </div>
    </div>
  );
}
