import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, Filter, X } from 'lucide-react';
import { Faculty } from '../types';
import { Modal } from './Modal';
import { clsx } from 'clsx';
import { 
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';

interface FacultyProps {
  faculty: Faculty[];
  onAdd: (faculty: Omit<Faculty, 'id'>) => void;
  onEdit: (id: string, data: Partial<Faculty>) => void;
  onDelete: (id: string) => void;
}

export function FacultyList({ faculty, onAdd, onEdit, onDelete }: FacultyProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  const [formData, setFormData] = useState({
    facultyId: '',
    name: '',
    department: 'CS',
    subject: '',
    qualification: '',
    salary: 0,
    email: '',
    status: 'Active' as 'Active' | 'Inactive'
  });

  const departments = ['CS', 'IT', 'E&TC', 'EE', 'Civil'];

  const filteredFaculty = faculty.filter(f => {
    const matchesSearch = f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          f.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === 'All' || f.department === departmentFilter;
    const matchesStatus = statusFilter === 'All' || f.status === statusFilter;

    return matchesSearch && matchesDept && matchesStatus;
  });

  // Analytics for Faculty Attendance (Active vs Inactive as Proxy or just a random distribution for demo if strict attendance data isn't in model)
  // Requirements: Present Faculty Count vs Absent Faculty Count.
  // Using Status: Active -> Present, Inactive -> Absent.
  const attendanceData = useMemo(() => {
      let present = 0;
      let absent = 0;
      filteredFaculty.forEach(f => {
          if (f.status === 'Active') present++;
          else absent++;
      });
      return [
          { name: 'Faculty Attendance', Present: present, Absent: absent }
      ];
  }, [filteredFaculty]);


  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      onEdit(editingId, formData);
    } else {
      onAdd(formData);
    }
    closeModal();
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ facultyId: '', name: '', department: 'CS', subject: '', qualification: '', salary: 0, email: '', status: 'Active' });
    setIsModalOpen(true);
  };

  const openEditModal = (fac: Faculty) => {
    setEditingId(fac.id);
    setFormData({
      facultyId: fac.facultyId,
      name: fac.name,
      department: fac.department,
      subject: fac.subject,
      qualification: fac.qualification,
      salary: fac.salary,
      email: fac.email,
      status: fac.status
    });
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingId(null);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setDepartmentFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="p-8 space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Faculty Management</h2>
          <p className="text-slate-500 text-sm dark:text-slate-400">Manage teaching staff, qualifications, and department allocations.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium shadow-lg shadow-blue-600/20 transition-all active:scale-95"
        >
          <Plus size={20} />
          Add Faculty
        </button>
      </div>

      {/* Faculty Attendance Analysis */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Faculty Attendance Analysis {departmentFilter !== 'All' ? `(${departmentFilter})` : ''}
            </h3>
            <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={attendanceData} layout="vertical" barSize={40}>
                        <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" />
                        <XAxis type="number" hide />
                        <YAxis type="category" dataKey="name" hide width={10}/>
                        <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                        <Legend verticalAlign="top" height={36}/>
                        <Bar dataKey="Present" fill="#43A047" name="Present Faculty" radius={[0, 4, 4, 0]} label={{ position: 'right', fill: '#43A047', fontWeight: 'bold' }} />
                        <Bar dataKey="Absent" fill="#E53935" name="Absent Faculty" radius={[0, 4, 4, 0]} label={{ position: 'right', fill: '#E53935', fontWeight: 'bold' }} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or subject..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
          />
        </div>
        
        <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
             <select 
                className="px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-w-[140px] dark:text-white"
                value={departmentFilter}
                onChange={(e) => setDepartmentFilter(e.target.value)}
            >
                <option value="All">All Departments</option>
                {departments.map(s => <option key={s} value={s}>{s}</option>)}
            </select>

            <select 
                className="px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-w-[140px] dark:text-white"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
            >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Inactive">Inactive</option>
            </select>

            {(searchTerm || departmentFilter !== 'All' || statusFilter !== 'All') && (
                <button onClick={clearFilters} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Clear Filters">
                    <X size={20} />
                </button>
            )}
        </div>
      </div>

      {/* Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col">
        <div className="overflow-x-auto max-h-[600px] overflow-y-auto">
            <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-700 border-b border-slate-100 dark:border-slate-700 sticky top-0 z-10 shadow-sm">
                <tr>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">ID</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Name</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Dept</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Subject</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Qual.</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Salary</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Email</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap bg-slate-50 dark:bg-slate-700">Status</th>
                <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm whitespace-nowrap text-right bg-slate-50 dark:bg-slate-700">Actions</th>
                </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                {filteredFaculty.length > 0 ? (
                    filteredFaculty.map((fac) => (
                    <tr key={fac.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group">
                        <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white whitespace-nowrap">{fac.facultyId}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center text-xs font-bold shrink-0">
                            {fac.name.charAt(0)}
                            </div>
                            <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{fac.name}</span>
                        </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">{fac.department}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">{fac.subject}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">{fac.qualification}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">${fac.salary.toLocaleString()}</td>
                        <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400 whitespace-nowrap">{fac.email}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                        <span className={clsx(
                            "px-3 py-1 rounded-full text-xs font-semibold",
                            fac.status === 'Active' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                        )}>
                            {fac.status}
                        </span>
                        </td>
                        <td className="px-6 py-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                            <button 
                            onClick={() => openEditModal(fac)}
                            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                            title="Edit Faculty"
                            >
                            <Edit2 size={16} />
                            </button>
                            <button 
                            onClick={() => onDelete(fac.id)}
                            className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                            title="Delete Faculty"
                            >
                            <Trash2 size={16} />
                            </button>
                        </div>
                        </td>
                    </tr>
                    ))
                ) : (
                    <tr>
                        <td colSpan={9} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                            No faculty members found matching your filters.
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
        title={editingId ? "Edit Faculty" : "Add New Faculty"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Faculty ID</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.facultyId}
                onChange={e => setFormData({...formData, facultyId: e.target.value})}
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>
          
          <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
              <input 
                required
                type="email" 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.email}
                onChange={e => setFormData({...formData, email: e.target.value})}
              />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <select 
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
                  value={formData.department}
                  onChange={e => setFormData({...formData, department: e.target.value})}
                  required
              >
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Subject</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.subject}
                onChange={e => setFormData({...formData, subject: e.target.value})}
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Qualification</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                placeholder="Ex: Ph.D."
                value={formData.qualification}
                onChange={e => setFormData({...formData, qualification: e.target.value})}
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Salary ($)</label>
              <input 
                required
                type="number" 
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                value={formData.salary}
                onChange={e => setFormData({...formData, salary: parseInt(e.target.value) || 0})}
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Status</label>
            <select 
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white"
              value={formData.status}
              onChange={e => setFormData({...formData, status: e.target.value as 'Active' | 'Inactive'})}
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>

          <div className="pt-4 flex justify-end gap-3">
            <button 
              type="button" 
              onClick={closeModal}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-600/20"
            >
              {editingId ? "Save Changes" : "Add Faculty"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
