import React, { useState, useMemo } from 'react';
import { Search, Plus, Edit2, Trash2, Filter, X, AlertCircle } from 'lucide-react';
import { Student } from '../types';
import { Modal } from './Modal';
import { clsx } from 'clsx';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';

interface StudentsProps {
  students: Student[];
  onAdd: (student: Omit<Student, 'id' | 'attendance'>) => void;
  onEdit: (id: string, data: Partial<Student>) => void;
  onDelete: (id: string) => void;
}

export function Students({ students, onAdd, onEdit, onDelete }: StudentsProps) {
  // Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [semesterFilter, setSemesterFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  // Modal States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  
  // Form State
  const [formData, setFormData] = useState({
    rollNo: '',
    name: '',
    department: 'CS',
    semester: '1st' as any,
    email: '',
    status: 'Active' as 'Active' | 'Inactive'
  });

  const departments = ['CS', 'IT', 'E&TC', 'EE', 'Civil']; 
  const semesters = ['1st', '2nd', '3rd', '4th', '5th', '6th'];

  // Filter Logic
  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          s.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDept = departmentFilter === 'All' || s.department === departmentFilter;
    const matchesSem = semesterFilter === 'All' || s.semester === semesterFilter;
    const matchesStatus = statusFilter === 'All' || s.status === statusFilter;

    return matchesSearch && matchesDept && matchesSem && matchesStatus;
  });

  const lowAttendanceStudents = filteredStudents.filter(s => s.attendance < 75);

  // Analytics Data (Dynamic based on filteredStudents)
  
  // 1. Bar Chart: X-axis: Semesters (1–6), Y-axis: Average Attendance %
  const attendanceBySemester = useMemo(() => {
      return semesters.map(sem => {
          const semStudents = filteredStudents.filter(s => s.semester === sem);
          const avg = semStudents.length > 0 
            ? Math.round(semStudents.reduce((acc, curr) => acc + curr.attendance, 0) / semStudents.length)
            : 0;
          return { name: sem, attendance: avg };
      });
  }, [filteredStudents, semesters]);

  // 2. Pie Chart: Present vs Absent Ratio (Overall of filtered students)
  const overallAttendance = useMemo(() => {
      if (filteredStudents.length === 0) return { present: 0, absent: 0 };
      const avg = Math.round(filteredStudents.reduce((acc, curr) => acc + curr.attendance, 0) / filteredStudents.length);
      return { present: avg, absent: 100 - avg };
  }, [filteredStudents]);

  const pieData = [
      { name: 'Present', value: overallAttendance.present, color: '#43A047' }, // Green
      { name: 'Absent', value: overallAttendance.absent, color: '#E53935' }   // Red
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingId) {
      onEdit(editingId, formData);
    } else {
      onAdd({ ...formData });
    }
    closeModal();
  };

  const openAddModal = () => {
    setEditingId(null);
    setFormData({ rollNo: '', name: '', department: 'CS', semester: '1st', email: '', status: 'Active' });
    setIsModalOpen(true);
  };

  const openEditModal = (student: Student) => {
    setEditingId(student.id);
    setFormData({
      rollNo: student.rollNo,
      name: student.name,
      department: student.department,
      semester: student.semester,
      email: student.email,
      status: student.status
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
    setSemesterFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Students Management</h2>
          <p className="text-slate-500 text-sm dark:text-slate-400">Manage student records, enrollment, and attendance.</p>
        </div>
        <button 
          onClick={openAddModal}
          className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg flex items-center gap-2 font-medium shadow-lg shadow-blue-600/20 transition-all active:scale-95"
        >
          <Plus size={20} />
          Add New Student
        </button>
      </div>

      {/* Filters Bar */}
      <div className="bg-white dark:bg-slate-800 p-4 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-4 items-center">
        <div className="relative flex-1 w-full md:w-auto">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input 
            type="text" 
            placeholder="Search by name or roll number..." 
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
                {departments.map(c => <option key={c} value={c}>{c}</option>)}
            </select>

            <select 
                className="px-4 py-2 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none min-w-[140px] dark:text-white"
                value={semesterFilter}
                onChange={(e) => setSemesterFilter(e.target.value)}
            >
                <option value="All">All Semesters</option>
                {semesters.map(s => <option key={s} value={s}>{s}</option>)}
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
            
            {(searchTerm || departmentFilter !== 'All' || semesterFilter !== 'All' || statusFilter !== 'All') && (
                <button onClick={clearFilters} className="p-2 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors" title="Clear Filters">
                    <X size={20} />
                </button>
            )}
        </div>
      </div>

      {/* Analytics Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                  Average Attendance by Semester
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={attendanceBySemester}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                        <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} />
                        <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#64748b'}} domain={[0, 100]} />
                        <RechartsTooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                         <defs>
                            <linearGradient id="blueGradient" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor="#3b82f6" stopOpacity={1}/>
                                <stop offset="100%" stopColor="#1d4ed8" stopOpacity={1}/>
                            </linearGradient>
                        </defs>
                        <Bar dataKey="attendance" fill="url(#blueGradient)" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
              </div>
          </div>
          <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 flex flex-col items-center justify-center">
              <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">Overall Attendance Ratio</h3>
              <div className="h-64 w-full max-w-xs">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={pieData}
                            cx="50%"
                            cy="50%"
                            innerRadius={60}
                            outerRadius={80}
                            paddingAngle={5}
                            dataKey="value"
                        >
                            {pieData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                        </Pie>
                        <Legend verticalAlign="bottom" height={36}/>
                        <RechartsTooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} />
                    </PieChart>
                </ResponsiveContainer>
              </div>
          </div>
      </div>

      {/* Low Attendance Alert Section */}
      {lowAttendanceStudents.length > 0 && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-100 dark:border-red-900/50 rounded-xl overflow-hidden">
              <div className="p-4 bg-red-100/50 dark:bg-red-900/30 flex items-center gap-2 text-red-700 dark:text-red-400 font-bold text-sm">
                  <AlertCircle size={18} />
                  Students with Low Attendance ({'<'} 75%)
              </div>
              <div className="max-h-64 overflow-y-auto">
                <table className="w-full text-left">
                    <thead className="bg-red-50/50 dark:bg-red-900/10 sticky top-0 backdrop-blur-sm">
                        <tr>
                            <th className="px-6 py-3 font-semibold text-red-800 dark:text-red-300 text-xs uppercase">Roll No</th>
                            <th className="px-6 py-3 font-semibold text-red-800 dark:text-red-300 text-xs uppercase">Name</th>
                            <th className="px-6 py-3 font-semibold text-red-800 dark:text-red-300 text-xs uppercase">Department</th>
                            <th className="px-6 py-3 font-semibold text-red-800 dark:text-red-300 text-xs uppercase">Semester</th>
                            <th className="px-6 py-3 font-semibold text-red-800 dark:text-red-300 text-xs uppercase text-center">Attendance %</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-red-100 dark:divide-red-900/30">
                        {lowAttendanceStudents.map(s => (
                            <tr key={s.id}>
                                <td className="px-6 py-3 text-sm font-medium text-red-900 dark:text-red-200">{s.rollNo}</td>
                                <td className="px-6 py-3 text-sm text-red-800 dark:text-red-300">{s.name}</td>
                                <td className="px-6 py-3 text-sm text-red-800 dark:text-red-300">{s.department}</td>
                                <td className="px-6 py-3 text-sm text-red-800 dark:text-red-300">{s.semester}</td>
                                <td className="px-6 py-3 text-sm font-bold text-red-600 dark:text-red-400 text-center">{s.attendance}%</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
              </div>
          </div>
      )}

      {/* Main Table */}
      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 dark:bg-slate-700 border-b border-slate-100 dark:border-slate-700">
            <tr>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Roll No</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Student Name</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Department</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Semester</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Email</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm text-center">Att. %</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm">Status</th>
              <th className="px-6 py-4 font-semibold text-slate-600 dark:text-slate-300 text-sm text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {filteredStudents.length > 0 ? (
                filteredStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors group">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{student.rollNo}</td>
                    <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-bold">
                        {student.name.charAt(0)}
                        </div>
                        <span className="text-sm text-slate-700 dark:text-slate-200 font-medium">{student.name}</span>
                    </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{student.department}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{student.semester}</td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{student.email}</td>
                    <td className="px-6 py-4 text-sm font-bold text-center">
                        <span className={clsx(
                            student.attendance < 75 ? "text-red-600" : "text-green-600"
                        )}>
                            {student.attendance}%
                        </span>
                    </td>
                    <td className="px-6 py-4">
                    <span className={clsx(
                        "px-3 py-1 rounded-full text-xs font-semibold",
                        student.status === 'Active' ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
                    )}>
                        {student.status}
                    </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button 
                        onClick={() => openEditModal(student)}
                        className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                        title="Edit Student"
                        >
                        <Edit2 size={16} />
                        </button>
                        <button 
                        onClick={() => onDelete(student.id)}
                        className="p-2 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete Student"
                        >
                        <Trash2 size={16} />
                        </button>
                    </div>
                    </td>
                </tr>
                ))
            ) : (
                <tr>
                    <td colSpan={8} className="px-6 py-12 text-center text-slate-500 dark:text-slate-400">
                        No students found matching your current filters.
                    </td>
                </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal */}
      <Modal 
        isOpen={isModalOpen} 
        onClose={closeModal} 
        title={editingId ? "Edit Student" : "Add New Student"}
      >
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Roll Number</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                value={formData.rollNo}
                onChange={e => setFormData({...formData, rollNo: e.target.value})}
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name</label>
              <input 
                required
                type="text" 
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email Address</label>
            <input 
              required
              type="email" 
              className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none dark:bg-slate-700 dark:text-white"
              value={formData.email}
              onChange={e => setFormData({...formData, email: e.target.value})}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
             <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Department</label>
              <select 
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-700 dark:text-white"
                  value={formData.department}
                  onChange={e => setFormData({...formData, department: e.target.value})}
                  required
              >
                  {departments.map(d => <option key={d} value={d}>{d}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Semester</label>
               <select 
                  className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-700 dark:text-white"
                  value={formData.semester}
                  onChange={e => setFormData({...formData, semester: e.target.value as any})}
                  required
              >
                  {semesters.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Status</label>
            <select 
                className="w-full px-4 py-2 border border-slate-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white dark:bg-slate-700 dark:text-white"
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
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700 rounded-lg font-medium"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium shadow-lg shadow-blue-600/20"
            >
              {editingId ? "Save Changes" : "Add Student"}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
