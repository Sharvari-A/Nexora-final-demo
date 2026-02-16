import { FileText, Award, Calendar, GraduationCap, ChevronRight } from 'lucide-react';
import { PageType } from '@/app/App';

interface DashboardProps {
  setCurrentPage: (page: PageType) => void;
}

interface DashboardCard {
  id: PageType;
  title: string;
  value: string | number;
  description: string;
  icon: React.ReactNode;
  bgColor: string;
  iconColor: string;
}

export function Dashboard({ setCurrentPage }: DashboardProps) {
  const cards: DashboardCard[] = [
    {
      id: 'assignments',
      title: 'Assignments Pending',
      value: 5,
      description: 'Assignments due this week',
      icon: <FileText className="w-8 h-8" />,
      bgColor: '#FFFFFF',
      iconColor: '#2979FF',
    },
    {
      id: 'grades',
      title: 'Overall Grade',
      value: 'A-',
      description: 'Current academic performance',
      icon: <Award className="w-8 h-8" />,
      bgColor: '#FFFFFF',
      iconColor: '#43A047',
    },
    {
      id: 'schedule',
      title: 'Today\'s Schedule',
      value: '4',
      description: 'Classes scheduled today',
      icon: <Calendar className="w-8 h-8" />,
      bgColor: '#FFFFFF',
      iconColor: '#42A5F5',
    },
    {
      id: 'certificates',
      title: 'Certificates',
      value: '3',
      description: 'Available certificates',
      icon: <GraduationCap className="w-8 h-8" />,
      bgColor: '#FFFFFF',
      iconColor: '#FFA726',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-white rounded-xl shadow-sm p-6" style={{ color: '#1A237E' }}>
        <h1 className="text-2xl mb-2">Dashboard Overview</h1>
        <p style={{ color: '#757575' }}>
          Track your academic progress and manage your activities all in one place
        </p>
      </div>

      {/* Dashboard Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => setCurrentPage(card.id)}
            className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-all duration-200 text-left group"
            style={{ borderLeft: `4px solid ${card.iconColor}` }}
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <div
                    className="p-3 rounded-lg"
                    style={{ backgroundColor: `${card.iconColor}15`, color: card.iconColor }}
                  >
                    {card.icon}
                  </div>
                  <div>
                    <p className="text-sm" style={{ color: '#757575' }}>
                      {card.title}
                    </p>
                    <p className="text-3xl font-semibold mt-1" style={{ color: '#1A237E' }}>
                      {card.value}
                    </p>
                  </div>
                </div>
                <p className="text-sm" style={{ color: '#757575' }}>
                  {card.description}
                </p>
              </div>
              <ChevronRight
                className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-opacity mt-2"
                style={{ color: card.iconColor }}
              />
            </div>
          </button>
        ))}
      </div>

      {/* Quick Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm mb-2" style={{ color: '#757575' }}>
            Attendance Rate
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#43A047' }}>
            92%
          </p>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full"
              style={{ width: '92%', backgroundColor: '#43A047' }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm mb-2" style={{ color: '#757575' }}>
            Completed Credits
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#1A237E' }}>
            45 / 60
          </p>
          <div className="mt-3 w-full bg-gray-200 rounded-full h-2">
            <div
              className="h-2 rounded-full"
              style={{ width: '75%', backgroundColor: '#42A5F5' }}
            />
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <p className="text-sm mb-2" style={{ color: '#757575' }}>
            Current Semester
          </p>
          <p className="text-2xl font-semibold" style={{ color: '#1A237E' }}>
            Spring 2026
          </p>
          <p className="text-sm mt-2" style={{ color: '#757575' }}>
            Week 3 of 16
          </p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
          Recent Activity
        </h3>
        <div className="space-y-3">
          <div className="flex items-center gap-3 pb-3" style={{ borderBottom: '1px solid #E0E0E0' }}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#43A047' }} />
            <div className="flex-1">
              <p className="text-sm" style={{ color: '#1A237E' }}>
                Data Structures Assignment submitted
              </p>
              <p className="text-xs" style={{ color: '#757575' }}>
                2 hours ago
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3 pb-3" style={{ borderBottom: '1px solid #E0E0E0' }}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#2979FF' }} />
            <div className="flex-1">
              <p className="text-sm" style={{ color: '#1A237E' }}>
                New grade posted for Database Management
              </p>
              <p className="text-xs" style={{ color: '#757575' }}>
                5 hours ago
              </p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: '#FFA726' }} />
            <div className="flex-1">
              <p className="text-sm" style={{ color: '#1A237E' }}>
                Bonafide certificate generated
              </p>
              <p className="text-xs" style={{ color: '#757575' }}>
                1 day ago
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
