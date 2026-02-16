import { Calendar, Clock, MapPin, Video, Users } from 'lucide-react';
import { useState } from 'react';

interface ScheduleEvent {
  id: string;
  title: string;
  type: 'class' | 'lab' | 'meeting' | 'exam';
  time: string;
  duration: string;
  location: string;
  instructor: string;
  date: string;
  isOnline?: boolean;
}

export function SchedulePage() {
  const [viewMode, setViewMode] = useState<'today' | 'week'>('today');

  const todayEvents: ScheduleEvent[] = [
    {
      id: '1',
      title: 'Data Structures',
      type: 'class',
      time: '9:00 AM',
      duration: '1h 30m',
      location: 'Room 301',
      instructor: 'Dr. Sarah Johnson',
      date: 'Jan 23, 2026',
    },
    {
      id: '2',
      title: 'Database Management Lab',
      type: 'lab',
      time: '11:00 AM',
      duration: '2h',
      location: 'Lab 102',
      instructor: 'Prof. Michael Chen',
      date: 'Jan 23, 2026',
    },
    {
      id: '3',
      title: 'Web Development',
      type: 'class',
      time: '2:00 PM',
      duration: '1h 30m',
      location: 'Online',
      instructor: 'Dr. Emily Williams',
      date: 'Jan 23, 2026',
      isOnline: true,
    },
    {
      id: '4',
      title: 'Project Team Meeting',
      type: 'meeting',
      time: '4:00 PM',
      duration: '1h',
      location: 'Room 205',
      instructor: 'Team Discussion',
      date: 'Jan 23, 2026',
    },
  ];

  const weekEvents: ScheduleEvent[] = [
    ...todayEvents,
    {
      id: '5',
      title: 'Operating Systems',
      type: 'class',
      time: '10:00 AM',
      duration: '1h 30m',
      location: 'Room 402',
      instructor: 'Dr. James Wilson',
      date: 'Jan 24, 2026',
    },
    {
      id: '6',
      title: 'Computer Networks',
      type: 'class',
      time: '2:00 PM',
      duration: '1h 30m',
      location: 'Room 303',
      instructor: 'Prof. Lisa Anderson',
      date: 'Jan 24, 2026',
    },
    {
      id: '7',
      title: 'Software Engineering',
      type: 'class',
      time: '9:00 AM',
      duration: '1h 30m',
      location: 'Room 301',
      instructor: 'Dr. Robert Brown',
      date: 'Jan 25, 2026',
    },
    {
      id: '8',
      title: 'Database Midterm',
      type: 'exam',
      time: '11:00 AM',
      duration: '2h',
      location: 'Exam Hall A',
      instructor: 'Prof. Michael Chen',
      date: 'Jan 26, 2026',
    },
  ];

  const events = viewMode === 'today' ? todayEvents : weekEvents;

  const getEventColor = (type: string) => {
    switch (type) {
      case 'class':
        return {
          bg: '#E3F2FD',
          border: '#2979FF',
          icon: '#2979FF',
        };
      case 'lab':
        return {
          bg: '#F3E5F5',
          border: '#9C27B0',
          icon: '#9C27B0',
        };
      case 'meeting':
        return {
          bg: '#FFF3E0',
          border: '#FFA726',
          icon: '#FFA726',
        };
      case 'exam':
        return {
          bg: '#FFEBEE',
          border: '#E53935',
          icon: '#E53935',
        };
      default:
        return {
          bg: '#E3F2FD',
          border: '#2979FF',
          icon: '#2979FF',
        };
    }
  };

  const getEventTypeLabel = (type: string) => {
    return type.charAt(0).toUpperCase() + type.slice(1);
  };

  const groupEventsByDate = () => {
    const grouped: { [key: string]: ScheduleEvent[] } = {};
    events.forEach((event) => {
      if (!grouped[event.date]) {
        grouped[event.date] = [];
      }
      grouped[event.date].push(event);
    });
    return grouped;
  };

  const groupedEvents = groupEventsByDate();

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl mb-2" style={{ color: '#1A237E' }}>
              My Schedule
            </h1>
            <p style={{ color: '#757575' }}>
              {viewMode === 'today'
                ? 'Your classes and events for today'
                : 'Your schedule for this week'}
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('today')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'today'
                  ? 'text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              style={
                viewMode === 'today'
                  ? { backgroundColor: '#2979FF' }
                  : { color: '#757575' }
              }
            >
              Today
            </button>
            <button
              onClick={() => setViewMode('week')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                viewMode === 'week'
                  ? 'text-white'
                  : 'bg-gray-100 hover:bg-gray-200'
              }`}
              style={
                viewMode === 'week'
                  ? { backgroundColor: '#2979FF' }
                  : { color: '#757575' }
              }
            >
              This Week
            </button>
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm mb-1" style={{ color: '#757575' }}>
            Today's Classes
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#2979FF' }}>
            {todayEvents.filter((e) => e.type === 'class').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm mb-1" style={{ color: '#757575' }}>
            Lab Sessions
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#9C27B0' }}>
            {todayEvents.filter((e) => e.type === 'lab').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm mb-1" style={{ color: '#757575' }}>
            Meetings
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#FFA726' }}>
            {todayEvents.filter((e) => e.type === 'meeting').length}
          </p>
        </div>
        <div className="bg-white rounded-lg shadow-sm p-4">
          <p className="text-sm mb-1" style={{ color: '#757575' }}>
            Total Hours
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#43A047' }}>
            6.5h
          </p>
        </div>
      </div>

      {/* Schedule List */}
      {Object.entries(groupedEvents).map(([date, dayEvents]) => (
        <div key={date} className="space-y-4">
          {/* Date Header */}
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5" style={{ color: '#2979FF' }} />
            <h3 className="text-lg" style={{ color: '#1A237E' }}>
              {date}
              {date === 'Jan 23, 2026' && (
                <span className="ml-2 text-sm" style={{ color: '#757575' }}>
                  (Today)
                </span>
              )}
            </h3>
          </div>

          {/* Events for this date */}
          <div className="space-y-3">
            {dayEvents.map((event) => {
              const colors = getEventColor(event.type);
              return (
                <div
                  key={event.id}
                  className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow"
                  style={{ borderLeft: `4px solid ${colors.border}` }}
                >
                  <div className="flex flex-col md:flex-row md:items-start gap-4">
                    {/* Time Section */}
                    <div className="flex items-center gap-3 md:w-40">
                      <div
                        className="p-2 rounded-lg"
                        style={{ backgroundColor: colors.bg }}
                      >
                        <Clock className="w-5 h-5" style={{ color: colors.icon }} />
                      </div>
                      <div>
                        <p className="font-medium" style={{ color: '#1A237E' }}>
                          {event.time}
                        </p>
                        <p className="text-xs" style={{ color: '#757575' }}>
                          {event.duration}
                        </p>
                      </div>
                    </div>

                    {/* Event Details */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <h4 className="text-lg mb-1" style={{ color: '#1A237E' }}>
                            {event.title}
                          </h4>
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className="text-xs px-2 py-1 rounded-full font-medium"
                              style={{
                                backgroundColor: colors.bg,
                                color: colors.icon,
                              }}
                            >
                              {getEventTypeLabel(event.type)}
                            </span>
                            {event.isOnline && (
                              <span
                                className="text-xs px-2 py-1 rounded-full font-medium flex items-center gap-1"
                                style={{
                                  backgroundColor: '#E8F5E9',
                                  color: '#43A047',
                                }}
                              >
                                <Video className="w-3 h-3" />
                                Online
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex flex-col md:flex-row md:items-center gap-3 md:gap-6 text-sm">
                        <div className="flex items-center gap-2">
                          <MapPin className="w-4 h-4" style={{ color: '#757575' }} />
                          <span style={{ color: '#757575' }}>{event.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Users className="w-4 h-4" style={{ color: '#757575' }} />
                          <span style={{ color: '#757575' }}>{event.instructor}</span>
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    {event.isOnline && (
                      <button
                        className="px-4 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap"
                        style={{ backgroundColor: '#43A047' }}
                      >
                        Join Meeting
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}

      {/* Weekly Overview */}
      {viewMode === 'week' && (
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
            Weekly Summary
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
              <p className="text-sm mb-1" style={{ color: '#757575' }}>
                Monday
              </p>
              <p className="text-xl font-semibold" style={{ color: '#2979FF' }}>
                4 events
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
              <p className="text-sm mb-1" style={{ color: '#757575' }}>
                Tuesday
              </p>
              <p className="text-xl font-semibold" style={{ color: '#2979FF' }}>
                2 events
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
              <p className="text-sm mb-1" style={{ color: '#757575' }}>
                Wednesday
              </p>
              <p className="text-xl font-semibold" style={{ color: '#2979FF' }}>
                1 event
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#FFEBEE' }}>
              <p className="text-sm mb-1" style={{ color: '#757575' }}>
                Thursday
              </p>
              <p className="text-xl font-semibold" style={{ color: '#E53935' }}>
                1 exam
              </p>
            </div>
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#F5F7FA' }}>
              <p className="text-sm mb-1" style={{ color: '#757575' }}>
                Friday
              </p>
              <p className="text-xl font-semibold" style={{ color: '#757575' }}>
                0 events
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
