import React, { useState } from 'react';
import { Search, Plus, Edit2, Trash2, Calendar, X } from 'lucide-react';
import { CampusEvent } from '../types';
import { Modal } from './Modal';
import { clsx } from 'clsx';
import { toast } from 'sonner';

interface EventsProps {
  events: CampusEvent[];
  onAdd: (event: Omit<CampusEvent, 'id' | 'status'>) => void;
  onEdit: (id: string, data: Partial<CampusEvent>) => void;
  onDelete: (id: string) => void;
}

export function Events({ events, onAdd, onEdit, onDelete }: EventsProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    title: '',
    category: 'Cultural' as 'Cultural' | 'Technical' | 'Sports',
    description: '',
    date: '' // YYYY-MM-DD for input
  });

  const filteredEvents = events.filter(e => {
      const matchesSearch = e.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesType = typeFilter === 'All' || e.category === typeFilter;
      return matchesSearch && matchesType;
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Convert YYYY-MM-DD to DD/MM/YYYY
    const [year, month, day] = formData.date.split('-');
    const formattedDate = `${day}/${month}/${year}`;

    if (editingId) {
      onEdit(editingId, {
          title: formData.title,
          category: formData.category,
          description: formData.description,
          date: formattedDate
      });
    } else {
      onAdd({
          title: formData.title,
          category: formData.category,
          description: formData.description,
          date: formattedDate
      });
    }
    closeModal();
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ title: '', category: 'Cultural', description: '', date: '' });
    setIsModalOpen(true);
  };

  const openEditModal = (event: CampusEvent) => {
    setEditingId(event.id);
    // Convert DD/MM/YYYY back to YYYY-MM-DD for input
    const [day, month, year] = event.date.split('/');
    const isoDate = `${year}-${month}-${day}`;
    
    setFormData({
      title: event.title,
      category: event.category,
      description: event.description,
      date: isoDate
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const getCategoryColor = (cat: string) => {
      switch(cat) {
          case 'Cultural': return 'bg-purple-100 text-purple-700';
          case 'Technical': return 'bg-blue-100 text-blue-700';
          case 'Sports': return 'bg-orange-100 text-orange-700';
          default: return 'bg-gray-100 text-gray-700';
      }
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Event Management</h2>
          <p className="text-slate-500 text-sm dark:text-slate-400">Organize and announce institute-wide activities.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium shadow-lg shadow-blue-600/20 transition-all active:scale-95"
        >
          <Plus size={20} />
          Add Event
        </button>
      </div>

      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search event title..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
          />
        </div>
        
        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
             <select 
                className="px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-w-[140px] dark:text-white"
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
            >
                <option value="All">All Types</option>
                <option value="Cultural">Cultural</option>
                <option value="Technical">Technical</option>
                <option value="Sports">Sports</option>
            </select>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col">
        <div className="overflow-x-auto">
            <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-700 border-b border-slate-100 dark:border-slate-700 sticky top-0 z-10 shadow-sm">
                <tr>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Event Title</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Type</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Date</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Description</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Status</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm text-right">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                    <tr key={event.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{event.title}</td>
                        <td className="px-6 py-4">
                            <span className={clsx(
                                "px-3 py-1 rounded-full text-xs font-semibold",
                                getCategoryColor(event.category)
                            )}>
                                {event.category}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{event.date}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 max-w-xs truncate">{event.description}</td>
                        <td className="px-6 py-4">
                            <span className={clsx(
                                "px-2 py-0.5 rounded text-xs font-bold uppercase",
                                event.status === 'Upcoming' ? "text-green-600 bg-green-50" : "text-gray-500 bg-gray-50"
                            )}>
                                {event.status}
                            </span>
                        </td>
                        <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                            onClick={() => openEditModal(event)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit Event"
                            >
                            <Edit2 size={16} />
                            </button>
                            <button 
                            onClick={() => onDelete(event.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Event"
                            >
                            <Trash2 size={16} />
                            </button>
                        </div>
                        </td>
                    </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={6} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                            No events found matching your filters.
                        </td>
                    </tr>
                )}
            </tbody>
            </table>
        </div>
      </div>

      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={editingId ? "Edit Event" : "Add New Event"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Event Title</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                value={formData.title}
                onChange={e => setFormData({...formData, title: e.target.value})}
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Event Type</label>
                    <select 
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                        value={formData.category}
                        onChange={e => setFormData({...formData, category: e.target.value as any})}
                    >
                        <option value="Cultural">Cultural</option>
                        <option value="Technical">Technical</option>
                        <option value="Sports">Sports</option>
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Event Date</label>
                    <input 
                        required
                        type="date" 
                        className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                        value={formData.date}
                        onChange={e => setFormData({...formData, date: e.target.value})}
                    />
                </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Description</label>
              <textarea 
                required
                rows={3}
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white resize-none"
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              />
            </div>

            <div className="pt-4 flex justify-end gap-3">
                <button 
                type="button" 
                onClick={closeModal}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 rounded-lg font-medium"
                >
                Cancel
                </button>
                <button 
                type="submit" 
                className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-600/20"
                >
                {editingId ? "Save Changes" : "Save Event"}
                </button>
            </div>
        </form>
      </Modal>
    </div>
  );
}
