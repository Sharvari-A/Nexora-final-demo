import { useState } from 'react';
import { ArrowLeft, Bell, ClipboardList, GraduationCap, Award, CheckCircle } from 'lucide-react';

interface Notification {
  id: string;
  type: 'assignment' | 'grade' | 'certificate' | 'general';
  message: string;
  timestamp: string;
  isRead: boolean;
}

interface NotificationsPageProps {
  onBack: () => void;
}

export default function NotificationsPage({ onBack }: NotificationsPageProps) {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: '1',
      type: 'assignment',
      message: 'New assignment posted for Data Structures',
      timestamp: '2 hours ago',
      isRead: false
    },
    {
      id: '2',
      type: 'grade',
      message: 'Grade updated for Database Management',
      timestamp: '5 hours ago',
      isRead: false
    },
    {
      id: '3',
      type: 'certificate',
      message: 'Bonafide certificate generated and ready for download',
      timestamp: '1 day ago',
      isRead: false
    },
    {
      id: '4',
      type: 'assignment',
      message: 'Assignment submission deadline extended for Web Development',
      timestamp: '1 day ago',
      isRead: true
    },
    {
      id: '5',
      type: 'general',
      message: 'Semester exam schedule released',
      timestamp: '2 days ago',
      isRead: true
    },
    {
      id: '6',
      type: 'grade',
      message: 'Mid-term results published for Machine Learning',
      timestamp: '3 days ago',
      isRead: true
    },
    {
      id: '7',
      type: 'assignment',
      message: 'New group project assigned for Software Engineering',
      timestamp: '4 days ago',
      isRead: true
    }
  ]);

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case 'assignment':
        return <ClipboardList className="w-5 h-5" style={{ color: '#FFA726' }} />;
      case 'grade':
        return <GraduationCap className="w-5 h-5" style={{ color: '#43A047' }} />;
      case 'certificate':
        return <Award className="w-5 h-5" style={{ color: '#2979FF' }} />;
      default:
        return <Bell className="w-5 h-5" style={{ color: '#42A5F5' }} />;
    }
  };

  const getNotificationBgColor = (type: string) => {
    switch (type) {
      case 'assignment':
        return '#FFF3E0';
      case 'grade':
        return '#E8F5E9';
      case 'certificate':
        return '#E3F2FD';
      default:
        return '#F5F7FA';
    }
  };

  const markAsRead = (id: string) => {
    setNotifications(prev =>
      prev.map(notif => (notif.id === id ? { ...notif, isRead: true } : notif))
    );
  };

  const markAllAsRead = () => {
    setNotifications(prev => prev.map(notif => ({ ...notif, isRead: true })));
  };

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b" style={{ borderColor: '#E0E0E0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button
                onClick={onBack}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-6 h-6" style={{ color: '#1A237E' }} />
              </button>
              <div>
                <h1 className="text-2xl" style={{ color: '#1A237E' }}>Notifications</h1>
                <p className="text-sm" style={{ color: '#757575' }}>
                  {unreadCount > 0 ? `${unreadCount} unread notifications` : 'All caught up!'}
                </p>
              </div>
            </div>

            {unreadCount > 0 && (
              <button
                onClick={markAllAsRead}
                className="px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: '#2979FF' }}
              >
                Mark all as read
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-3">
          {notifications.map(notification => (
            <div
              key={notification.id}
              onClick={() => !notification.isRead && markAsRead(notification.id)}
              className={`bg-white rounded-lg shadow-md p-5 transition-all cursor-pointer ${
                notification.isRead ? 'opacity-70' : 'hover:shadow-lg'
              }`}
              style={{
                borderLeft: `4px solid ${notification.isRead ? '#E0E0E0' : '#2979FF'}`
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{ backgroundColor: getNotificationBgColor(notification.type) }}
                >
                  {getNotificationIcon(notification.type)}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <p
                      className={notification.isRead ? '' : 'font-medium'}
                      style={{ color: '#1A237E' }}
                    >
                      {notification.message}
                    </p>
                    {!notification.isRead && (
                      <div
                        className="w-2 h-2 rounded-full flex-shrink-0 mt-2"
                        style={{ backgroundColor: '#2979FF' }}
                      />
                    )}
                  </div>
                  <p className="text-sm mt-1" style={{ color: '#757575' }}>
                    {notification.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {notifications.length === 0 && (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <Bell className="w-16 h-16 mx-auto mb-4" style={{ color: '#42A5F5' }} />
            <h3 className="text-xl mb-2" style={{ color: '#1A237E' }}>No notifications</h3>
            <p style={{ color: '#757575' }}>You're all caught up!</p>
          </div>
        )}
      </main>
    </div>
  );
}
