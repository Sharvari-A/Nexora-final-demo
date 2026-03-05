import { useState } from 'react';
import { ArrowLeft, Clock, MapPin, Video, Users, Calendar as CalendarIcon, BookOpen, User, FileText, CheckCircle, X } from 'lucide-react';

interface ScheduleItem {
  id: string;
  date: string;
  day: string;
  name: string;
  time: string;
  endTime: string;
  type: 'class' | 'lab' | 'meeting';
  location: string;
  instructor: string;
  syllabus?: string;
  duration?: string;
  attendance?: 'present' | 'upcoming';
}

interface SchedulePageProps {
  onBack: () => void;
}

export default function SchedulePage({ onBack }: SchedulePageProps) {
  const [viewMode, setViewMode] = useState<'list' | 'calendar'>('list');
  const [selectedSubject, setSelectedSubject] = useState<ScheduleItem | null>(null);

  const scheduleItems: ScheduleItem[] = [
    {
      id: '1',
      date: 'Feb 5, 2026',
      day: 'Today',
      name: 'Data Structures',
      time: '9:00 AM',
      endTime: '10:30 AM',
      type: 'class',
      location: 'Room 301, Block A',
      instructor: 'Dr. Robert Smith',
      syllabus: 'Binary Trees, AVL Trees, Tree Traversals, Binary Search Trees, Applications of Trees in Data Storage and Retrieval',
      duration: '1.5 hours',
      attendance: 'upcoming'
    },
    {
      id: '2',
      date: 'Feb 5, 2026',
      day: 'Today',
      name: 'Web Development Lab',
      time: '11:00 AM',
      endTime: '1:00 PM',
      type: 'lab',
      location: 'Computer Lab 2',
      instructor: 'Prof. Emily Chen',
      syllabus: 'Practical session on React.js, State Management, Component Lifecycle, Hooks, Building Interactive UIs',
      duration: '2 hours',
      attendance: 'upcoming'
    },
    {
      id: '3',
      date: 'Feb 5, 2026',
      day: 'Today',
      name: 'Project Discussion',
      time: '2:00 PM',
      endTime: '3:00 PM',
      type: 'meeting',
      location: 'Online - Zoom',
      instructor: 'Dr. Michael Brown',
      syllabus: 'Final year project milestone review, progress presentation, feedback session',
      duration: '1 hour',
      attendance: 'upcoming'
    },
    {
      id: '4',
      date: 'Feb 5, 2026',
      day: 'Today',
      name: 'Database Systems',
      time: '3:30 PM',
      endTime: '5:00 PM',
      type: 'class',
      location: 'Room 205, Block B',
      instructor: 'Dr. Sarah Johnson',
      syllabus: 'SQL Query Optimization, Indexing Strategies, Query Execution Plans, Performance Tuning',
      duration: '1.5 hours',
      attendance: 'upcoming'
    },
    {
      id: '5',
      date: 'Feb 6, 2026',
      day: 'Tomorrow',
      name: 'Machine Learning',
      time: '9:00 AM',
      endTime: '10:30 AM',
      type: 'class',
      location: 'Room 401, Block A',
      instructor: 'Dr. David Lee',
      syllabus: 'Linear Regression, Model Training, Feature Selection, Evaluation Metrics, Overfitting and Underfitting',
      duration: '1.5 hours',
      attendance: 'upcoming'
    },
    {
      id: '6',
      date: 'Feb 6, 2026',
      day: 'Tomorrow',
      name: 'Operating Systems',
      time: '11:00 AM',
      endTime: '12:30 PM',
      type: 'class',
      location: 'Room 302, Block A',
      instructor: 'Prof. Anna Williams',
      syllabus: 'CPU Scheduling Algorithms, FCFS, SJF, Round Robin, Priority Scheduling, Performance Comparison',
      duration: '1.5 hours',
      attendance: 'upcoming'
    },
    {
      id: '7',
      date: 'Feb 6, 2026',
      day: 'Tomorrow',
      name: 'ML Lab Session',
      time: '2:00 PM',
      endTime: '4:00 PM',
      type: 'lab',
      location: 'Computer Lab 1',
      instructor: 'Dr. David Lee',
      syllabus: 'Hands-on implementation of regression models using Python, scikit-learn library, data preprocessing',
      duration: '2 hours',
      attendance: 'upcoming'
    },
    {
      id: '8',
      date: 'Feb 7, 2026',
      day: 'Friday',
      name: 'Software Engineering',
      time: '10:00 AM',
      endTime: '11:30 AM',
      type: 'class',
      location: 'Room 203, Block B',
      instructor: 'Dr. James Wilson',
      syllabus: 'UML Diagrams, Use Case Diagrams, Class Diagrams, Sequence Diagrams, Software Design Patterns',
      duration: '1.5 hours',
      attendance: 'upcoming'
    },
    {
      id: '9',
      date: 'Feb 7, 2026',
      day: 'Friday',
      name: 'Team Meeting',
      time: '1:00 PM',
      endTime: '2:00 PM',
      type: 'meeting',
      location: 'Room 105, Block C',
      instructor: 'Project Guide',
      syllabus: 'Weekly team sync, task distribution, sprint planning, blockers discussion',
      duration: '1 hour',
      attendance: 'upcoming'
    }
  ];

  const handleSubjectClick = (item: ScheduleItem) => {
    setSelectedSubject(item);
  };

  const closeDetailsModal = () => {
    setSelectedSubject(null);
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'class':
        return '#42A5F5';
      case 'lab':
        return '#FFA726';
      case 'meeting':
        return '#9C27B0';
      default:
        return '#757575';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'class':
        return <Users className="w-4 h-4" />;
      case 'lab':
        return <Video className="w-4 h-4" />;
      case 'meeting':
        return <Users className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const groupedSchedule = scheduleItems.reduce((acc, item) => {
    if (!acc[item.day]) {
      acc[item.day] = [];
    }
    acc[item.day].push(item);
    return acc;
  }, {} as Record<string, ScheduleItem[]>);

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
                <h1 className="text-2xl" style={{ color: '#1A237E' }}>Schedule</h1>
                <p className="text-sm" style={{ color: '#757575' }}>Your upcoming classes and events</p>
              </div>
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={() => setViewMode('list')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'list' ? 'text-white' : 'border'
                }`}
                style={{
                  backgroundColor: viewMode === 'list' ? '#2979FF' : 'transparent',
                  borderColor: viewMode === 'list' ? 'transparent' : '#E0E0E0',
                  color: viewMode === 'list' ? 'white' : '#1A237E'
                }}
              >
                List View
              </button>
              <button
                onClick={() => setViewMode('calendar')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  viewMode === 'calendar' ? 'text-white' : 'border'
                }`}
                style={{
                  backgroundColor: viewMode === 'calendar' ? '#2979FF' : 'transparent',
                  borderColor: viewMode === 'calendar' ? 'transparent' : '#E0E0E0',
                  color: viewMode === 'calendar' ? 'white' : '#1A237E'
                }}
              >
                Calendar View
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'list' ? (
          <div className="space-y-8">
            {Object.entries(groupedSchedule).map(([day, items]) => (
              <div key={day}>
                <div className="flex items-center gap-3 mb-4">
                  <CalendarIcon className="w-5 h-5" style={{ color: '#2979FF' }} />
                  <h2 className="text-xl" style={{ color: '#1A237E' }}>{day}</h2>
                  <span className="text-sm" style={{ color: '#757575' }}>
                    ({items[0].date})
                  </span>
                </div>
                
                <div className="space-y-3">
                  {items.map(item => (
                    <div
                      key={item.id}
                      className="bg-white rounded-lg shadow-md p-5 transition-all hover:shadow-lg"
                      style={{ borderLeft: `4px solid ${getTypeColor(item.type)}` }}
                      onClick={() => handleSubjectClick(item)}
                    >
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span
                              className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs text-white capitalize"
                              style={{ backgroundColor: getTypeColor(item.type) }}
                            >
                              {getTypeIcon(item.type)}
                              {item.type}
                            </span>
                            <h3 className="text-lg" style={{ color: '#1A237E' }}>{item.name}</h3>
                          </div>
                          
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm" style={{ color: '#757575' }}>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{item.time} - {item.endTime}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{item.location}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Users className="w-4 h-4" />
                              <span>{item.instructor}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md p-8">
            <div className="text-center py-12">
              <CalendarIcon className="w-24 h-24 mx-auto mb-4" style={{ color: '#42A5F5' }} />
              <h3 className="text-2xl mb-2" style={{ color: '#1A237E' }}>Calendar View</h3>
              <p className="mb-6" style={{ color: '#757575' }}>
                Interactive calendar view with all your scheduled classes and events
              </p>
              
              {/* Simple Calendar Grid Representation */}
              <div className="max-w-4xl mx-auto">
                <div className="grid grid-cols-7 gap-2 mb-4">
                  {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                    <div key={day} className="text-center font-medium py-2" style={{ color: '#1A237E' }}>
                      {day}
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-7 gap-2">
                  {Array.from({ length: 35 }, (_, i) => {
                    const dayNum = i - 2;
                    const hasEvent = dayNum === 5 || dayNum === 6 || dayNum === 7;
                    return (
                      <div
                        key={i}
                        className={`aspect-square rounded-lg flex items-center justify-center text-sm ${
                          hasEvent ? 'font-medium' : ''
                        }`}
                        style={{
                          backgroundColor: dayNum < 1 || dayNum > 28 ? '#F5F7FA' : hasEvent ? '#E3F2FD' : 'white',
                          border: '1px solid #E0E0E0',
                          color: dayNum < 1 || dayNum > 28 ? '#BDBDBD' : hasEvent ? '#2979FF' : '#1A237E'
                        }}
                      >
                        {dayNum > 0 && dayNum <= 28 && dayNum}
                        {hasEvent && dayNum > 0 && dayNum <= 28 && (
                          <div className="absolute bottom-1 left-1/2 transform -translate-x-1/2">
                            <div className="w-1 h-1 rounded-full" style={{ backgroundColor: '#2979FF' }} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                
                <div className="mt-6 text-sm" style={{ color: '#757575' }}>
                  <p>Click on any date to view detailed schedule</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Subject Details Modal */}
      {selectedSubject && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full">
            <div className="border-b px-6 py-4 flex items-center justify-between" style={{ borderColor: '#E0E0E0' }}>
              <div>
                <h2 className="text-2xl" style={{ color: '#1A237E' }}>{selectedSubject.name}</h2>
                <span
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs text-white capitalize mt-2"
                  style={{ backgroundColor: getTypeColor(selectedSubject.type) }}
                >
                  {getTypeIcon(selectedSubject.type)}
                  {selectedSubject.type}
                </span>
              </div>
              <button
                onClick={closeDetailsModal}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" style={{ color: '#757575' }} />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                    <Users className="w-4 h-4" />
                    <span>Faculty Name</span>
                  </div>
                  <p style={{ color: '#1A237E' }}>{selectedSubject.instructor}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                    <Clock className="w-4 h-4" />
                    <span>Duration</span>
                  </div>
                  <p style={{ color: '#1A237E' }}>{selectedSubject.duration}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                    <Clock className="w-4 h-4" />
                    <span>Time</span>
                  </div>
                  <p style={{ color: '#1A237E' }}>{selectedSubject.time} - {selectedSubject.endTime}</p>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                    <MapPin className="w-4 h-4" />
                    <span>Location</span>
                  </div>
                  <p style={{ color: '#1A237E' }}>{selectedSubject.location}</p>
                </div>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <BookOpen className="w-4 h-4" />
                  <span>Syllabus Summary</span>
                </div>
                <p style={{ color: '#1A237E' }}>{selectedSubject.syllabus}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <CheckCircle className="w-4 h-4" />
                  <span>Attendance Status</span>
                </div>
                <span
                  className="inline-block px-3 py-1 rounded-full text-sm text-white capitalize"
                  style={{ backgroundColor: selectedSubject.attendance === 'present' ? '#43A047' : '#FFA726' }}
                >
                  {selectedSubject.attendance}
                </span>
              </div>

              <button
                onClick={closeDetailsModal}
                className="w-full mt-4 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                style={{ backgroundColor: '#2979FF' }}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}