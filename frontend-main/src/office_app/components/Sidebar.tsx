import React from 'react';
import { 
  LayoutDashboard, 
  Users, 
  GraduationCap, 
  CreditCard, 
  Settings, 
  LogOut,
  CalendarDays
} from 'lucide-react';
import { clsx } from 'clsx';
import { AdminProfile } from '../types';

type View = 'dashboard' | 'students' | 'faculty' | 'fees' | 'events' | 'settings' | 'notifications' | 'profile';

interface SidebarProps {
  currentView: View;
  onViewChange: (view: View) => void;
  user: AdminProfile;
}

export function Sidebar({ currentView, onViewChange, user }: SidebarProps) {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'students', label: 'Students Management', icon: Users },
    { id: 'faculty', label: 'Faculty Management', icon: GraduationCap },
    { id: 'fees', label: 'Fees Management', icon: CreditCard },
    { id: 'events', label: 'Event Management', icon: CalendarDays },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  return (
    <div className="h-screen w-72 bg-gradient-to-b from-blue-900 to-blue-800 text-white flex flex-col fixed left-0 top-0 shadow-xl z-50">
      {/* Logo Area */}
      <div className="p-6 flex items-center gap-3 border-b border-blue-700/50">
        <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-blue-900 font-bold text-xl shadow-lg">
          N
        </div>
        <div>
          <h1 className="text-xl font-bold tracking-wider">NEXORA</h1>
          <p className="text-xs text-blue-200">Smart Campus</p>
        </div>
      </div>

      {/* Admin Profile */}
      <div className="p-6 pb-2">
        <div className="flex items-center gap-3 bg-blue-800/50 p-3 rounded-xl border border-blue-700/50 cursor-pointer hover:bg-blue-700/50 transition-colors" onClick={() => onViewChange('profile')}>
          <img 
            src={user.avatar} 
            alt="Admin" 
            className="w-10 h-10 rounded-full border-2 border-blue-400"
          />
          <div className="overflow-hidden">
            <p className="font-semibold text-sm truncate">{user.name}</p>
            <p className="text-xs text-blue-300 truncate">{user.role}</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id as View)}
              className={clsx(
                "w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all duration-200",
                isActive 
                  ? "bg-white/10 text-white shadow-md border-l-4 border-blue-400" 
                  : "text-blue-100 hover:bg-white/5 hover:text-white hover:translate-x-1"
              )}
            >
              <Icon size={20} />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-700/50">
        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium text-red-200 hover:bg-red-500/10 hover:text-red-100 transition-colors">
          <LogOut size={20} />
          Logout
        </button>
      </div>
    </div>
  );
}
