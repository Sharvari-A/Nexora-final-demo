import { useState } from 'react';
import { Bell, User, ClipboardList, GraduationCap, Calendar, Award, GraduationCapIcon } from 'lucide-react';
import AssignmentsPage from './components/AssignmentsPage';
import GradesPage from './components/GradesPage';
import SchedulePage from './components/SchedulePage';
import CertificatePage from './components/CertificatePage';
import NotificationsPage from './components/NotificationsPage';
import ProfilePage from './components/ProfilePage';

type Page = 'dashboard' | 'assignments' | 'grades' | 'schedule' | 'certificates' | 'notifications' | 'profile';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('dashboard');
  const [notificationCount] = useState(5);
  const [pendingAssignments, setPendingAssignments] = useState(6);

  const renderPage = () => {
    switch (currentPage) {
      case 'assignments':
        return <AssignmentsPage onBack={() => setCurrentPage('dashboard')} onAssignmentSubmit={(id) => handleAssignmentSubmit(id)} />;
      case 'grades':
        return <GradesPage onBack={() => setCurrentPage('dashboard')} />;
      case 'schedule':
        return <SchedulePage onBack={() => setCurrentPage('dashboard')} />;
      case 'certificates':
        return <CertificatePage onBack={() => setCurrentPage('dashboard')} />;
      case 'notifications':
        return <NotificationsPage onBack={() => setCurrentPage('dashboard')} />;
      case 'profile':
        return <ProfilePage onBack={() => setCurrentPage('dashboard')} />;
      default:
        return <Dashboard />;
    }
  };

  const handleAssignmentSubmit = (id: string) => {
    setPendingAssignments(prev => Math.max(0, prev - 1));
  };

  const Dashboard = () => (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b" style={{ borderColor: '#E0E0E0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              {/* Student Portal Logo */}
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-lg flex items-center justify-center" style={{ backgroundColor: '#2979FF' }}>
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div className="hidden sm:block">
                  <h2 className="text-lg" style={{ color: '#1A237E' }}>Student Portal</h2>
                </div>
              </div>

              <div className="border-l pl-4" style={{ borderColor: '#E0E0E0' }}>
                <h1 className="text-xl" style={{ color: '#1A237E' }}>Welcome, Sarah Johnson</h1>
                <p className="text-sm" style={{ color: '#757575' }}>Student Dashboard</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              {/* Notification Icon */}
              <button 
                onClick={() => setCurrentPage('notifications')}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors relative"
              >
                <Bell className="w-6 h-6" style={{ color: '#1A237E' }} />
                {notificationCount > 0 && (
                  <span 
                    className="absolute -top-1 -right-1 w-5 h-5 rounded-full text-white text-xs flex items-center justify-center"
                    style={{ backgroundColor: '#E53935' }}
                  >
                    {notificationCount}
                  </span>
                )}
              </button>

              {/* Profile Avatar - Clickable */}
              <button 
                onClick={() => setCurrentPage('profile')}
                className="w-10 h-10 rounded-full overflow-hidden hover:ring-2 hover:ring-offset-2 transition-all"
                style={{ backgroundColor: '#2979FF', '--tw-ring-color': '#2979FF' } as any}
              >
                <div className="w-full h-full flex items-center justify-center text-white">
                  <User className="w-5 h-5" />
                </div>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Dashboard Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Assignments Card */}
          <div 
            onClick={() => setCurrentPage('assignments')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
            style={{ borderLeft: '4px solid #FFA726' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#FFF3E0' }}>
                    <ClipboardList className="w-6 h-6" style={{ color: '#FFA726' }} />
                  </div>
                  <h2 className="text-xl" style={{ color: '#1A237E' }}>Assignments Pending</h2>
                </div>
                <div className="mt-4">
                  <p className="text-4xl mb-2" style={{ color: '#1A237E' }}>{pendingAssignments}</p>
                  <p className="text-sm" style={{ color: '#757575' }}>Pending submissions</p>
                </div>
              </div>
              <div className="text-right">
                <span 
                  className="inline-block px-3 py-1 rounded-full text-xs text-white"
                  style={{ backgroundColor: '#FFA726' }}
                >
                  Action Required
                </span>
              </div>
            </div>
          </div>

          {/* Grades Card */}
          <div 
            onClick={() => setCurrentPage('grades')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
            style={{ borderLeft: '4px solid #43A047' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E8F5E9' }}>
                    <GraduationCap className="w-6 h-6" style={{ color: '#43A047' }} />
                  </div>
                  <h2 className="text-xl" style={{ color: '#1A237E' }}>Grades</h2>
                </div>
                <div className="mt-4">
                  <p className="text-4xl mb-2" style={{ color: '#1A237E' }}>A-</p>
                  <p className="text-sm" style={{ color: '#757575' }}>Overall Performance</p>
                </div>
              </div>
              <div className="text-right">
                <span 
                  className="inline-block px-3 py-1 rounded-full text-xs text-white"
                  style={{ backgroundColor: '#43A047' }}
                >
                  Excellent
                </span>
              </div>
            </div>
          </div>

          {/* Schedule Card - Updated to "Today's Schedule" */}
          <div 
            onClick={() => setCurrentPage('schedule')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
            style={{ borderLeft: '4px solid #42A5F5' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E3F2FD' }}>
                    <Calendar className="w-6 h-6" style={{ color: '#42A5F5' }} />
                  </div>
                  <h2 className="text-xl" style={{ color: '#1A237E' }}>Today's Schedule</h2>
                </div>
                <div className="mt-4">
                  <p className="text-4xl mb-2" style={{ color: '#1A237E' }}>4</p>
                  <p className="text-sm" style={{ color: '#757575' }}>Classes today</p>
                </div>
              </div>
              <div className="text-right">
                <span 
                  className="inline-block px-3 py-1 rounded-full text-xs text-white"
                  style={{ backgroundColor: '#42A5F5' }}
                >
                  Today
                </span>
              </div>
            </div>
          </div>

          {/* Certificate Card */}
          <div 
            onClick={() => setCurrentPage('certificates')}
            className="bg-white rounded-lg shadow-md p-6 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-1"
            style={{ borderLeft: '4px solid #2979FF' }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#E3F2FD' }}>
                    <Award className="w-6 h-6" style={{ color: '#2979FF' }} />
                  </div>
                  <h2 className="text-xl" style={{ color: '#1A237E' }}>Certificate Generation</h2>
                </div>
                <div className="mt-4">
                  <p className="text-sm mb-2" style={{ color: '#1A237E' }}>View, download, or request certificates</p>
                  <p className="text-sm" style={{ color: '#757575' }}>3 certificates available</p>
                </div>
              </div>
              <div className="text-right">
                <span 
                  className="inline-block px-3 py-1 rounded-full text-xs text-white"
                  style={{ backgroundColor: '#2979FF' }}
                >
                  Available
                </span>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );

  return renderPage();
}