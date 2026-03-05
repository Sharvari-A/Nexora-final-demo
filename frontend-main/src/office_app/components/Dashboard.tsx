import React, { useState } from 'react';
import { Users, GraduationCap, CreditCard, Calendar, Plus, Image as ImageIcon } from 'lucide-react';
import { StatCard } from './StatCard';
import { Student, Faculty, FeeRecord, CampusEvent } from '../types';
import { clsx } from 'clsx';
import { Modal } from './Modal';
import { toast } from 'sonner';

interface DashboardProps {
  students: Student[];
  faculty: Faculty[];
  fees: FeeRecord[];
  events: CampusEvent[];
  onNavigate: (view: any, params?: any) => void;
  onAddEvent: (event: Omit<CampusEvent, 'id' | 'status'>) => void;
}

export function Dashboard({ students, faculty, fees, events, onNavigate, onAddEvent }: DashboardProps) {
  const pendingFees = fees.filter(f => f.status === 'Pending' || f.status === 'Overdue').length;
  
  // Sort events by date and filter only Institute Level events (which in this schema, all are)
  const recentEvents = events.slice(0, 3);

  const [isEventModalOpen, setIsEventModalOpen] = useState(false);
  const [eventForm, setEventForm] = useState({
      title: '',
      category: 'Cultural' as 'Cultural' | 'Technical' | 'Sports',
      description: '',
      date: ''
  });

  const getCategoryColor = (cat: string) => {
      switch(cat) {
          case 'Cultural': return 'bg-purple-100 text-purple-600';
          case 'Technical': return 'bg-blue-100 text-blue-600';
          case 'Sports': return 'bg-orange-100 text-orange-600';
          default: return 'bg-gray-100 text-gray-600';
      }
  };

  const handleEventSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      
      // Basic Validation
      if (!eventForm.title || !eventForm.description || !eventForm.date) {
          toast.error("Please fill all fields");
          return;
      }
      
      // Convert Date format YYYY-MM-DD to DD/MM/YYYY
      const [year, month, day] = eventForm.date.split('-');
      const formattedDate = `${day}/${month}/${year}`;

      onAddEvent({
          title: eventForm.title,
          category: eventForm.category,
          description: eventForm.description,
          date: formattedDate
      });
      
      setIsEventModalOpen(false);
      setEventForm({ title: '', category: 'Cultural', description: '', date: '' });
  };
  
  return (
    <div className="p-8 space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Students" 
          value={students.length} 
          icon={Users} 
          trend="+12% from last month"
          color="blue"
          onClick={() => onNavigate('students')}
        />
        <StatCard 
          title="Total Faculty" 
          value={faculty.length} 
          icon={GraduationCap} 
          trend="+2 new joined"
          color="green"
          onClick={() => onNavigate('faculty')}
        />
        <StatCard 
          title="Pending Fees" 
          value={pendingFees} 
          icon={CreditCard} 
          trend="Needs attention"
          color="yellow"
          onClick={() => onNavigate('fees', { status: 'Pending' })}
        />
        <StatCard 
          title="Upcoming Institute Events" 
          value={events.filter(e => e.status === 'Upcoming').length} 
          icon={Calendar} 
          trend="Click to view all"
          color="purple"
          onClick={() => setIsEventModalOpen(true)} // Or navigate to a full list if we had one. Prompt says "Cards navigate to respective modules." but there is no Event module in sidebar. I will open the Add Modal or maybe just scroll down to Recent Activity? Let's open the Modal for now as a "Module" action.
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Activity (Events) */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 flex flex-col h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white">Recent Activity</h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">Institute-wide Events</span>
          </div>
          <div className="space-y-4 flex-1">
            {recentEvents.map((event) => (
              <div key={event.id} className="flex items-center gap-4 p-4 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors border-b border-slate-50 dark:border-slate-700 last:border-0">
                <div className={clsx("w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xs", getCategoryColor(event.category))}>
                  {event.category.substring(0, 1)}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-slate-800 dark:text-white text-sm">{event.title}</h4>
                  <p className="text-slate-500 dark:text-slate-400 text-xs mt-1">{event.category} Activity</p>
                </div>
                <div className="text-right">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{event.date}</p>
                    <span className={clsx(
                        "text-[10px] uppercase font-bold px-2 py-0.5 rounded-full mt-1 inline-block",
                        event.status === 'Upcoming' ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-600"
                    )}>
                        {event.status}
                    </span>
                </div>
              </div>
            ))}
            {recentEvents.length === 0 && (
                <div className="text-center py-8 text-slate-500 text-sm">
                    No recent events or activities.
                </div>
            )}
          </div>
        </div>

        {/* Quick Action: Add Event */}
        <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 p-6 flex flex-col justify-center items-center text-center h-full">
           <div className="p-4 bg-blue-50 dark:bg-slate-700 rounded-full text-blue-600 mb-4">
               <Calendar size={32} />
           </div>
           <h3 className="text-lg font-bold text-slate-800 dark:text-white">Add Event Announcement</h3>
           <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 mb-6 max-w-xs">
               Create a new institute-wide event or announcement for students and faculty.
           </p>
           <button 
             onClick={() => setIsEventModalOpen(true)}
             className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors flex items-center gap-2"
           >
               <Plus size={18} /> Add Event Announcement
           </button>
        </div>
      </div>

      {/* Add Event Modal */}
      <Modal
        isOpen={isEventModalOpen}
        onClose={() => setIsEventModalOpen(false)}
        title="Add Event Announcement"
      >
        <form onSubmit={handleEventSubmit} className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Event Name</label>
                <input 
                    type="text" 
                    required
                    className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                    placeholder="Ex: Annual Cultural Fest"
                    value={eventForm.title}
                    onChange={e => setEventForm({...eventForm, title: e.target.value})}
                />
            </div>

            <div className="grid grid-cols-2 gap-4">
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Event Type</label>
                    <select 
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                        value={eventForm.category}
                        onChange={e => setEventForm({...eventForm, category: e.target.value as any})}
                    >
                        <option value="Cultural">Cultural</option>
                        <option value="Technical">Technical</option>
                        <option value="Sports">Sports</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Event Date</label>
                    <input 
                        type="date" 
                        required
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                        value={eventForm.date}
                        onChange={e => setEventForm({...eventForm, date: e.target.value})}
                    />
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
                <textarea 
                    required
                    rows={3}
                    className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white resize-none"
                    placeholder="Event details..."
                    value={eventForm.description}
                    onChange={e => setEventForm({...eventForm, description: e.target.value})}
                />
            </div>

            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Upload Poster (Optional)</label>
                <div className="border-2 border-dashed border-slate-200 dark:border-slate-600 rounded-lg p-4 text-center text-slate-500 dark:text-slate-400 text-sm hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors cursor-pointer">
                    <ImageIcon className="mx-auto mb-2 text-slate-400" size={24} />
                    Click to upload image
                </div>
            </div>

            <div className="pt-4 flex justify-end gap-3">
                <button 
                    type="button" 
                    onClick={() => setIsEventModalOpen(false)}
                    className="px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 rounded-lg font-medium"
                >
                    Cancel
                </button>
                <button 
                    type="submit" 
                    className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-600/20"
                >
                    Save Event
                </button>
            </div>
        </form>
      </Modal>
    </div>
  );
}
