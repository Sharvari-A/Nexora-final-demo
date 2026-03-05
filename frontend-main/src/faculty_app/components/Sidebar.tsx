import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  BookOpen, 
  FileText, 
  ClipboardList, 
  Users, 
  Bus, 
  UserCheck, 
  FileBarChart, 
  LogOut 
} from 'lucide-react';

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/faculty' },
  { name: 'Study Materials', icon: BookOpen, path: '/faculty/study-materials' },
  { name: 'Assignments', icon: FileText, path: '/faculty/assignments' },
  { name: 'Marks', icon: ClipboardList, path: '/faculty/marks' },
  { name: 'Attendance', icon: UserCheck, path: '/faculty/attendance' },
  { name: 'Bus Fees', icon: Bus, path: '/faculty/bus-fees' },
  { name: 'Students', icon: Users, path: '/faculty/students' },
  { name: 'Reports', icon: FileBarChart, path: '/faculty/reports' },
];

export function Sidebar() {
  const location = useLocation();

  return (
    <div className="w-64 bg-gradient-to-b from-[#0B5ED7] to-[#0a4cb5] text-white h-screen fixed left-0 top-0 flex flex-col">
      {/* Logo Section */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
            <span className="text-[#0B5ED7] font-bold text-xl">N</span>
          </div>
          <span className="text-2xl font-bold tracking-wide">NEXORA</span>
        </div>
        <p className="text-xs text-white/70 mt-1 ml-13">Smart Campus</p>
      </div>

      {/* Faculty Profile */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center">
            <span className="text-lg font-semibold">AC</span>
          </div>
          <div>
            <h3 className="font-semibold">Akash Chatake</h3>
            <p className="text-xs text-white/70">Information Technology</p>
          </div>
        </div>
      </div>

      {/* Navigation Menu */}
      <nav className="flex-1 py-4 overflow-y-auto">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-6 py-3 transition-all ${
                isActive
                  ? 'bg-white/20 border-l-4 border-white'
                  : 'hover:bg-white/10 border-l-4 border-transparent'
              }`}
            >
              <Icon size={20} />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-white/10">
        <button className="flex items-center gap-3 px-6 py-3 w-full hover:bg-white/10 rounded-lg transition-all">
          <LogOut size={20} />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </div>
  );
}