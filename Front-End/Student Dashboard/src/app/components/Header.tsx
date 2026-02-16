import { Bell, Home, Menu, X } from 'lucide-react';
import { PageType } from '@/app/App';
import { useState } from 'react';

interface HeaderProps {
  currentPage: PageType;
  setCurrentPage: (page: PageType) => void;
}

export function Header({ currentPage, setCurrentPage }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [notificationCount] = useState(3);

  return (
    <header 
      className="sticky top-0 z-50 shadow-sm" 
      style={{ backgroundColor: '#2979FF' }}
    >
      <div className="container mx-auto px-4 py-4 max-w-7xl">
        <div className="flex items-center justify-between">
          {/* Left section - Logo/Home */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentPage('dashboard')}
              className="flex items-center gap-2 text-white hover:opacity-80 transition-opacity"
            >
              <Home className="w-6 h-6" />
              <span className="hidden sm:inline font-medium">Student Portal</span>
            </button>
          </div>

          {/* Center section - Welcome message (hidden on mobile) */}
          <div className="hidden md:block text-white">
            <h2 className="text-lg">Welcome, Sarah Johnson! 👋</h2>
          </div>

          {/* Right section - Profile and Notification */}
          <div className="flex items-center gap-4">
            {/* Notification Icon */}
            <button className="relative p-2 text-white hover:bg-white/10 rounded-full transition-colors">
              <Bell className="w-5 h-5" />
              {notificationCount > 0 && (
                <span 
                  className="absolute -top-1 -right-1 w-5 h-5 text-xs flex items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: '#E53935' }}
                >
                  {notificationCount}
                </span>
              )}
            </button>

            {/* Profile Picture */}
            <div className="w-10 h-10 rounded-full overflow-hidden bg-white/20 flex items-center justify-center text-white font-medium">
              <span>SJ</span>
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white hover:bg-white/10 rounded-lg transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Welcome Message */}
        <div className="md:hidden mt-3 text-white/90 text-sm">
          Welcome, Sarah Johnson! 👋
        </div>

        {/* Mobile Navigation Menu */}
        {mobileMenuOpen && (
          <nav className="md:hidden mt-4 pb-2 space-y-2">
            <button
              onClick={() => {
                setCurrentPage('dashboard');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'dashboard' ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Dashboard
            </button>
            <button
              onClick={() => {
                setCurrentPage('assignments');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'assignments' ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Assignments
            </button>
            <button
              onClick={() => {
                setCurrentPage('grades');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'grades' ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Grades
            </button>
            <button
              onClick={() => {
                setCurrentPage('schedule');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'schedule' ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Schedule
            </button>
            <button
              onClick={() => {
                setCurrentPage('certificates');
                setMobileMenuOpen(false);
              }}
              className={`w-full text-left px-4 py-2 rounded-lg transition-colors ${
                currentPage === 'certificates' ? 'bg-white/20 text-white' : 'text-white/90 hover:bg-white/10'
              }`}
            >
              Certificates
            </button>
          </nav>
        )}
      </div>
    </header>
  );
}
