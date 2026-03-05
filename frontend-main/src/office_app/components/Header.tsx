import React from 'react';
import { Bell, Search, ChevronDown } from 'lucide-react';
import { AdminProfile } from '../types';

interface HeaderProps {
  title: string;
  onNotificationClick: () => void;
  onProfileClick: () => void;
  user: AdminProfile;
  unreadCount: number;
}

export function Header({ title, onNotificationClick, onProfileClick, user, unreadCount }: HeaderProps) {
  return (
    <header className="h-20 bg-gradient-to-r from-blue-900 to-blue-800 text-white flex items-center justify-between px-8 shadow-md ml-72">
      <h2 className="text-xl font-bold tracking-tight">{title}</h2>

      <div className="flex items-center gap-6">
        {/* Search */}
        <div className="relative hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-blue-300" size={18} />
          <input 
            type="text" 
            placeholder="Global search..." 
            className="bg-blue-800/50 border border-blue-700 text-white pl-10 pr-4 py-2 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 w-64 placeholder-blue-300"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button 
            onClick={onNotificationClick}
            className="relative p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <Bell size={20} />
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-blue-900"></span>
            )}
          </button>
          
          <div 
            onClick={onProfileClick}
            className="flex items-center gap-3 pl-4 border-l border-blue-700/50 cursor-pointer group"
          >
            <img 
              src={user.avatar} 
              alt="Profile" 
              className="w-9 h-9 rounded-full border-2 border-blue-400 group-hover:border-white transition-colors"
            />
            <ChevronDown size={16} className="text-blue-300 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </header>
  );
}
