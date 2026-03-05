import { Bell, ChevronDown } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  title: string;
}

export function Header({ title }: HeaderProps) {
  const [showDropdown, setShowDropdown] = useState(false);

  return (
    <header className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white py-4 px-8 flex items-center justify-between shadow-md">
      <h1 className="text-2xl font-bold">{title}</h1>
      
      <div className="flex items-center gap-6">
        {/* Notification Bell */}
        <button className="relative hover:bg-white/10 p-2 rounded-lg transition-all">
          <Bell size={24} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* Profile Dropdown */}
        <div className="relative">
          <button 
            className="flex items-center gap-3 hover:bg-white/10 px-3 py-2 rounded-lg transition-all"
            onClick={() => setShowDropdown(!showDropdown)}
          >
            <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
              <span className="font-semibold">AC</span>
            </div>
            <ChevronDown size={20} />
          </button>

          {showDropdown && (
            <div className="absolute right-0 mt-2 w-48 bg-white text-gray-800 rounded-lg shadow-lg overflow-hidden z-50">
              <div className="p-3 border-b">
                <p className="font-semibold">Akash Chatake</p>
                <p className="text-sm text-gray-600">Faculty</p>
              </div>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Profile</button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100">Settings</button>
              <button className="w-full text-left px-4 py-2 hover:bg-gray-100 text-red-600">Logout</button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}