import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { assignments } from '@faculty/data/mockData';
import { FileText, Calendar, Clock, Users, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Assignments() {
  const navigate = useNavigate();
  const [assignmentList] = useState(assignments);
  const [filterStatus, setFilterStatus] = useState('All');

  const statuses = ['All', 'Active', 'Expired', 'Graded'];

  const filteredAssignments = filterStatus === 'All' 
    ? assignmentList 
    : assignmentList.filter(a => a.status === filterStatus);

  const getStatusColor = (status: string) => {
    switch(status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Expired': return 'bg-red-100 text-red-800';
      case 'Graded': return 'bg-blue-100 text-blue-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <Layout title="Assignments Management">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Assignments</h2>
            <p className="text-gray-600 mt-1">Create and manage student assignments</p>
          </div>
          <button 
            onClick={() => navigate('/create-assignment')}
            className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center gap-2"
          >
            <Plus size={20} />
            Create Assignment
          </button>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Status</label>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
          >
            {statuses.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        {/* Assignments List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredAssignments.map((assignment) => (
            <div 
              key={assignment.id} 
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => navigate(`/assignments/${assignment.id}`)}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-lg flex items-center justify-center">
                    <FileText className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-lg font-bold text-gray-800">{assignment.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(assignment.status)}`}>
                        {assignment.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-3">{assignment.subject}</p>
                    <div className="flex items-center gap-6 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>Upload: {new Date(assignment.uploadDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock size={16} />
                        <span>Due: {new Date(assignment.dueDate).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users size={16} />
                        <span>{assignment.submissions}/{assignment.totalStudents} Submitted</span>
                      </div>
                    </div>
                  </div>
                </div>
                <button className="bg-[#0B5ED7] text-white px-4 py-2 rounded-lg font-medium hover:bg-[#0a4cb5] transition-colors">
                  View Details
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredAssignments.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Assignments Found</h3>
            <p className="text-gray-600">No assignments found with the selected status.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
