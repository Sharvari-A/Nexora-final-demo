import React, { useState } from 'react';
import { Bell, Lock, LogOut, Moon, Sun } from 'lucide-react';
import { toast } from 'sonner';
import { clsx } from 'clsx';

interface SettingsProps {
    onLogout: () => void;
    isDarkMode: boolean;
    onToggleTheme: () => void;
}

export function Settings({ onLogout, isDarkMode, onToggleTheme }: SettingsProps) {
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });

  const handleChangePassword = (e: React.FormEvent) => {
      e.preventDefault();
      
      if (!passwords.current || !passwords.new || !passwords.confirm) {
          toast.error('Please fill in all fields.');
          return;
      }

      if (passwords.new !== passwords.confirm) {
          toast.error('New passwords do not match.');
          return;
      }

      if (passwords.new.length < 6) {
          toast.error('Password must be at least 6 characters long.');
          return;
      }

      // Simulate API call
      toast.promise(
          new Promise((resolve) => setTimeout(resolve, 1000)),
          {
              loading: 'Updating password...',
              success: 'Password changed successfully.',
              error: 'Failed to update password.'
          }
      );
      
      setPasswords({ current: '', new: '', confirm: '' });
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">System Settings</h2>
        <p className="text-slate-500 text-sm dark:text-slate-400">Configure platform preferences and security.</p>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 divide-y divide-slate-100 dark:divide-slate-700 max-w-2xl">
        
        {/* Theme Settings */}
        <div className="p-6 flex items-center justify-between">
           <div className="flex items-start gap-4">
               <div className="p-2 bg-purple-50 text-purple-600 rounded-lg"><Moon size={20} /></div>
               <div>
                   <h3 className="font-bold text-slate-800 dark:text-white">Appearance</h3>
                   <p className="text-sm text-slate-500 dark:text-slate-400">Switch between light and dark themes.</p>
               </div>
           </div>
           <button 
             onClick={onToggleTheme}
             className={clsx(
                 "relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2",
                 isDarkMode ? "bg-blue-600" : "bg-slate-200"
             )}
           >
               <span className={clsx(
                   "inline-block h-4 w-4 transform rounded-full bg-white transition-transform",
                   isDarkMode ? "translate-x-6" : "translate-x-1"
               )} />
           </button>
        </div>

        {/* Security */}
        <div className="p-6 flex items-start gap-4">
           <div className="p-2 bg-blue-50 text-blue-600 rounded-lg"><Lock size={20} /></div>
           <div className="flex-1">
              <h3 className="font-bold text-slate-800 dark:text-white">Change Password</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">Update your account password. Ensure it is at least 6 characters long.</p>
              
              <form onSubmit={handleChangePassword} className="space-y-4 max-w-md">
                  <div>
                      <input 
                        type="password" 
                        placeholder="Current Password" 
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        value={passwords.current}
                        onChange={e => setPasswords({...passwords, current: e.target.value})}
                      />
                  </div>
                  <div>
                      <input 
                        type="password" 
                        placeholder="New Password" 
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        value={passwords.new}
                        onChange={e => setPasswords({...passwords, new: e.target.value})}
                      />
                  </div>
                  <div>
                      <input 
                        type="password" 
                        placeholder="Confirm New Password" 
                        className="w-full px-4 py-2 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:border-slate-600 dark:text-white"
                        value={passwords.confirm}
                        onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                      />
                  </div>
                  <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors shadow-md">
                      Update Password
                  </button>
              </form>
           </div>
        </div>

        {/* Logout */}
         <div className="p-6 flex items-start gap-4">
           <div className="p-2 bg-red-50 text-red-600 rounded-lg"><LogOut size={20} /></div>
           <div className="flex-1">
              <h3 className="font-bold text-slate-800 dark:text-white">Session Management</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">Sign out from your current session.</p>
              <button onClick={onLogout} className="px-4 py-2 border border-red-200 text-red-600 rounded-lg text-sm font-medium hover:bg-red-50 transition-colors dark:border-red-900/50 dark:hover:bg-red-900/20">
                  Logout
              </button>
           </div>
        </div>

      </div>
    </div>
  );
}
