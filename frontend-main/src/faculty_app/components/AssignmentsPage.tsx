import { FileText, Plus, Calendar, Clock, CheckCircle, AlertCircle, XCircle } from 'lucide-react';
import { useState } from 'react';

interface Assignment {
  id: number;
  title: string;
  subject: string;
  description: string;
  uploadDate: string;
  dueDate: string;
  status: 'active' | 'completed' | 'overdue';
  submitted: number;
  total: number;
}

export default function AssignmentsPage() {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: 1,
      title: 'Binary Tree Implementation',
      subject: 'Data Structures',
      description: 'Implement BST with insert, delete, and search operations',
      uploadDate: '2026-01-20',
      dueDate: '2026-02-05',
      status: 'active',
      submitted: 120,
      total: 180,
    },
    {
      id: 2,
      title: 'SQL Query Assignment',
      subject: 'DBMS',
      description: 'Write complex SQL queries for given scenarios',
      uploadDate: '2026-01-18',
      dueDate: '2026-02-03',
      status: 'active',
      submitted: 145,
      total: 180,
    },
    {
      id: 3,
      title: 'OOP Project',
      subject: 'Java Programming',
      description: 'Create a library management system using OOP',
      uploadDate: '2026-01-15',
      dueDate: '2026-01-28',
      status: 'overdue',
      submitted: 160,
      total: 180,
    },
    {
      id: 4,
      title: 'React Component Design',
      subject: 'Web Development',
      description: 'Build reusable React components',
      uploadDate: '2026-01-10',
      dueDate: '2026-01-25',
      status: 'completed',
      submitted: 180,
      total: 180,
    },
  ]);

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    dueDate: '',
    file: null as File | null,
  });

  const handleCreateAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    const newAssignment: Assignment = {
      id: assignments.length + 1,
      title: formData.title,
      subject: formData.subject,
      description: formData.description,
      uploadDate: new Date().toISOString().split('T')[0],
      dueDate: formData.dueDate,
      status: 'active',
      submitted: 0,
      total: 180,
    };
    setAssignments([newAssignment, ...assignments]);
    setFormData({ title: '', subject: '', description: '', dueDate: '', file: null });
    setShowCreateForm(false);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-green-600 bg-green-100';
      case 'overdue': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <Clock className="w-4 h-4" />;
      case 'completed': return <CheckCircle className="w-4 h-4" />;
      case 'overdue': return <XCircle className="w-4 h-4" />;
      default: return <AlertCircle className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Create Button */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <FileText className="w-6 h-6 text-[#0B5ED7]" />
            Assignments Management
          </h2>
          <button
            onClick={() => setShowCreateForm(!showCreateForm)}
            className="px-6 py-3 bg-gradient-to-r from-[#0B5ED7] to-[#0a4eb8] text-white rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Create Assignment
          </button>
        </div>
      </div>

      {/* Create Assignment Form */}
      {showCreateForm && (
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Create New Assignment</h3>
          <form onSubmit={handleCreateAssignment} className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Assignment Title *</label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                  required
                  placeholder="Enter assignment title"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
                <select
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                  required
                >
                  <option value="">Select Subject</option>
                  <option>Data Structures</option>
                  <option>DBMS</option>
                  <option>Java Programming</option>
                  <option>Web Development</option>
                  <option>Computer Networks</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Description *</label>
              <textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                rows={3}
                required
                placeholder="Assignment description and requirements"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Due Date *</label>
                <input
                  type="date"
                  value={formData.dueDate}
                  onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File (Optional)</label>
                <input
                  type="file"
                  onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                />
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-[#0B5ED7] to-[#0a4eb8] text-white rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Create Assignment
              </button>
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg font-semibold hover:bg-gray-300 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Assignments List */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">All Assignments ({assignments.length})</h3>
        <div className="space-y-4">
          {assignments.map((assignment) => (
            <div
              key={assignment.id}
              className="border border-gray-200 rounded-lg p-5 hover:border-[#0B5ED7] hover:shadow-md transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h4 className="text-lg font-bold text-gray-800">{assignment.title}</h4>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1 ${getStatusColor(assignment.status)}`}>
                      {getStatusIcon(assignment.status)}
                      {assignment.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm mb-3">{assignment.description}</p>
                  <div className="flex items-center gap-6 text-sm">
                    <span className="font-medium text-[#0B5ED7]">{assignment.subject}</span>
                    <span className="flex items-center gap-1 text-gray-600">
                      <Calendar className="w-4 h-4" />
                      Due: {assignment.dueDate}
                    </span>
                    <span className="text-gray-600">
                      Submitted: <span className="font-semibold">{assignment.submitted}/{assignment.total}</span>
                    </span>
                  </div>
                </div>
              </div>
              
              {/* Progress Bar */}
              <div className="mt-3">
                <div className="flex items-center justify-between text-xs text-gray-600 mb-1">
                  <span>Submission Progress</span>
                  <span>{Math.round((assignment.submitted / assignment.total) * 100)}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4eb8] h-2 rounded-full transition-all"
                    style={{ width: `${(assignment.submitted / assignment.total) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
