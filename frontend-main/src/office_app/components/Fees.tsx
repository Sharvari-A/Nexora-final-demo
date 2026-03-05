import React, { useState, useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend
} from 'recharts';
import { FeeRecord } from '../types';
import { Search, CheckCircle, Trash2, X } from 'lucide-react';
import { clsx } from 'clsx';

interface FeesProps {
  fees: FeeRecord[];
  onUpdateStatus: (id: string, status: 'Paid' | 'Pending' | 'Overdue') => void;
  onDelete: (id: string) => void;
  initialStatus?: string;
}

export function Fees({ fees, onUpdateStatus, onDelete, initialStatus }: FeesProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState(initialStatus || 'All');
  const [departmentFilter, setDepartmentFilter] = useState('All');

  const departments = ['CS', 'IT', 'E&TC', 'EE', 'Civil'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  // 1. Filter Table Data
  const filteredFees = fees.filter(f => {
    const matchesSearch = f.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          f.rollNo.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
    const matchesDept = departmentFilter === 'All' || f.department === departmentFilter;

    return matchesSearch && matchesStatus && matchesDept;
  });

  // 2. Prepare Chart Data (Clean Monthly Trend - Paid vs Pending)
  const chartData = useMemo(() => {
      // Base data for chart - filter by Dept/Status only to show overall trend
      const baseData = fees.filter(f => {
         const matchesDept = departmentFilter === 'All' || f.department === departmentFilter;
         const matchesStatus = statusFilter === 'All' || f.status === statusFilter;
         return matchesDept && matchesStatus;
      });
      
      const data: { [key: string]: { name: string, Collected: number } } = {};
      
      months.forEach(m => {
          data[m] = { name: m, Collected: 0 };
      });

      baseData.forEach(fee => {
          const [d, m, y] = fee.date.split('/').map(Number);
          const date = new Date(y, m - 1, d);
          const monthName = date.toLocaleString('default', { month: 'short' });
          
          if (data[monthName]) {
              // The prompt asks for "Amount Collected" on Y-axis.
              // So we should sum only 'Paid' amounts OR sum all amounts if filtered?
              // "Collection Trend" usually implies what has been collected.
              if (fee.status === 'Paid') {
                  data[monthName].Collected += fee.amount;
              }
          }
      });

      return Object.values(data);
  }, [fees, departmentFilter, statusFilter]);

  const clearFilters = () => {
    setSearchTerm('');
    setStatusFilter('All');
    setDepartmentFilter('All');
  };

  return (
    <div className="p-8 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex justify-between items-center">
         <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Fees Management</h2>
          <p className="text-slate-500 text-sm dark:text-slate-400">Track payments, invoices, and financial status.</p>
        </div>
      </div>

      {/* Collection Trend Chart */}
      <div className="bg-white dark:bg-slate-800 p-6 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700">
            <h3 className="text-lg font-bold text-slate-800 dark:text-white mb-4">
                Collection Trend {departmentFilter !== 'All' ? `(${departmentFilter})` : ''}
            </h3>
            <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" strokeOpacity={0.5} />
                        <XAxis 
                            dataKey="name" 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{fontSize: 12, fill: '#64748b'}} 
                        />
                        <YAxis 
                            axisLine={false} 
                            tickLine={false} 
                            tick={{fontSize: 12, fill: '#64748b'}} 
                            tickFormatter={(value) => `$${value}`}
                        />
                        <RechartsTooltip 
                            cursor={{fill: 'transparent'}} 
                            contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                            formatter={(value) => [`$${value}`, "Amount Collected"]}
                        />
                        <Legend iconType="circle" />
                        <Bar dataKey="Collected" fill="#3b82f6" name="Amount Collected" radius={[4, 4, 0, 0]} barSize={40} />
                    </BarChart>
                </ResponsiveContainer>
            </div>
      </div>

      <div className="bg-white dark:bg-slate-800 rounded-xl shadow-sm border border-slate-100 dark:border-slate-700 overflow-hidden flex flex-col">
        {/* Filters */}
        <div className="p-4 border-b border-slate-100 dark:border-slate-700 flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full md:w-auto">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                <input 
                    type="text" 
                    placeholder="Search by student or roll no..." 
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-9 pr-4 py-1.5 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                />
            </div>
            
            <div className="flex gap-4 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                <select 
                    className="px-3 py-1.5 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    value={departmentFilter}
                    onChange={(e) => setDepartmentFilter(e.target.value)}
                >
                    <option value="All">All Departments</option>
                    {departments.map(d => <option key={d} value={d}>{d}</option>)}
                </select>

                <select 
                    className="px-3 py-1.5 bg-slate-50 dark:bg-slate-700 border-none rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none dark:text-white"
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                >
                    <option value="All">All Status</option>
                    <option value="Paid">Paid</option>
                    <option value="Pending">Pending</option>
                    <option value="Overdue">Overdue</option>
                </select>

                {(searchTerm || statusFilter !== 'All' || departmentFilter !== 'All') && (
                    <button onClick={clearFilters} className="ml-auto text-red-500 text-xs hover:underline flex items-center gap-1">
                        <X size={12} /> Clear Filters
                    </button>
                )}
            </div>
        </div>

        <div className="overflow-x-auto">
        <table className="w-full text-left">
            <thead className="bg-slate-50 dark:bg-slate-700 border-b border-slate-100 dark:border-slate-700">
            <tr>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Student</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Roll No</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Department</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Amount</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Date</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 font-semibold text-slate-600 dark:text-slate-300 text-xs uppercase tracking-wider text-right">Actions</th>
            </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
            {filteredFees.length > 0 ? (
                filteredFees.map((fee) => (
                <tr key={fee.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/50">
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">{fee.studentName}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400 font-mono">{fee.rollNo}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{fee.department}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{fee.type}</td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">${fee.amount.toLocaleString()}</td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">{fee.date}</td>
                    <td className="px-6 py-4">
                    <span className={clsx(
                        "px-2 py-1 rounded-full text-[10px] font-bold uppercase tracking-wide",
                        fee.status === 'Paid' ? "bg-green-100 text-green-700" :
                        fee.status === 'Pending' ? "bg-yellow-100 text-yellow-700" :
                        "bg-red-100 text-red-700"
                    )}>
                        {fee.status}
                    </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                        {fee.status !== 'Paid' && (
                        <button 
                            onClick={() => onUpdateStatus(fee.id, 'Paid')}
                            title="Mark as Paid"
                            className="p-1.5 text-slate-400 hover:text-green-600 hover:bg-green-50 rounded-lg transition-colors"
                        >
                            <CheckCircle size={16} />
                        </button>
                        )}
                        <button 
                        onClick={() => onDelete(fee.id)}
                        className="p-1.5 text-slate-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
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
                        No fee records found.
                    </td>
                </tr>
            )}
            </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
