import React from 'react';
import { AdminProfile } from '../types';
import { User, Mail, Phone, Clock, LogOut, Edit2, Shield } from 'lucide-react';

interface ProfileProps {
  user: AdminProfile;
  onLogout: () => void;
}

export function Profile({ user, onLogout }: ProfileProps) {
  return (
    <div className="p-8 max-w-4xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">My Profile</h2>
        <p className="text-slate-500 text-sm">Manage your account settings and preferences.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        {/* Banner */}
        <div className="h-32 bg-gradient-to-r from-blue-600 to-blue-800 relative">
          <div className="absolute -bottom-12 left-8">
            <img 
              src={user.avatar} 
              alt={user.name} 
              className="w-24 h-24 rounded-full border-4 border-white shadow-md bg-white"
            />
          </div>
        </div>

        {/* Content */}
        <div className="pt-16 pb-8 px-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h1 className="text-2xl font-bold text-slate-800">{user.name}</h1>
              <div className="flex items-center gap-2 text-slate-500 mt-1">
                <Shield size={16} className="text-blue-600" />
                <span className="font-medium text-blue-600">{user.role}</span>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-slate-200 rounded-lg text-slate-600 font-medium hover:bg-slate-50 transition-colors">
              <Edit2 size={16} /> Edit Profile
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Contact Information</h3>
              
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-white text-slate-600 rounded-lg shadow-sm">
                  <Mail size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Email Address</p>
                  <p className="text-sm font-medium text-slate-900">{user.email}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-white text-slate-600 rounded-lg shadow-sm">
                  <Phone size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Phone Number</p>
                  <p className="text-sm font-medium text-slate-900">{user.phone}</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-slate-900 uppercase tracking-wider mb-4">Account Status</h3>
              
              <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-white text-slate-600 rounded-lg shadow-sm">
                  <Clock size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Last Login</p>
                  <p className="text-sm font-medium text-slate-900">{user.lastLogin}</p>
                </div>
              </div>
              
               <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl">
                <div className="p-2 bg-white text-green-600 rounded-lg shadow-sm">
                  <User size={20} />
                </div>
                <div>
                  <p className="text-xs text-slate-500">Account Status</p>
                  <p className="text-sm font-medium text-green-600">Active</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 pt-6 border-t border-slate-100">
            <button onClick={onLogout} className="flex items-center gap-2 text-red-600 font-medium hover:text-red-700 hover:bg-red-50 px-4 py-2 rounded-lg transition-colors">
              <LogOut size={20} />
              Sign Out from All Devices
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
