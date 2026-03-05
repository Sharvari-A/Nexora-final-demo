import { Layout } from '@faculty/components/Layout';
import { useParams, useNavigate } from 'react-router-dom';
import { assignments, students } from '@faculty/data/mockData';
import { ArrowLeft, Calendar, Clock, Users, FileText, Download, CheckCircle, XCircle } from 'lucide-react';

export default function AssignmentDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const assignment = assignments.find(a => a.id === parseInt(id || '0'));

  if (!assignment) {
    return (
      <Layout title="Assignment Not Found">
        <div className="text-center py-12">
          <h2 className="text-2xl font-bold text-gray-800">Assignment Not Found</h2>
          <button 
            onClick={() => navigate('/assignments')}
            className="mt-4 text-[#0B5ED7] hover:underline"
          >
            Back to Assignments
          </button>
        </div>
      </Layout>
    );
  }

  // Mock submission data
  const submissions = students.slice(0, assignment.submissions).map(student => ({
    ...student,
    submissionDate: '2026-02-01',
    status: 'Submitted',
  }));

  const pending = students.slice(assignment.submissions).map(student => ({
    ...student,
    status: 'Pending',
  }));

  return (
    <Layout title="Assignment Details">
      <div className="space-y-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/assignments')}
          className="flex items-center gap-2 text-[#0B5ED7] hover:text-[#0a4cb5] font-medium"
        >
          <ArrowLeft size={20} />
          Back to Assignments
        </button>

        {/* Assignment Info */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-lg flex items-center justify-center">
              <FileText className="text-white" size={32} />
            </div>
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-gray-800 mb-2">{assignment.title}</h2>
              <p className="text-lg text-gray-600">{assignment.subject}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
            <div className="flex items-center gap-3">
              <Calendar className="text-[#0B5ED7]" size={24} />
              <div>
                <p className="text-sm text-gray-600">Upload Date</p>
                <p className="font-semibold">{new Date(assignment.uploadDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Clock className="text-[#F59E0B]" size={24} />
              <div>
                <p className="text-sm text-gray-600">Due Date</p>
                <p className="font-semibold">{new Date(assignment.dueDate).toLocaleDateString()}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Users className="text-[#10B981]" size={24} />
              <div>
                <p className="text-sm text-gray-600">Submissions</p>
                <p className="font-semibold">{assignment.submissions}/{assignment.totalStudents}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <FileText className="text-[#8B5CF6]" size={24} />
              <div>
                <p className="text-sm text-gray-600">Status</p>
                <p className="font-semibold">{assignment.status}</p>
              </div>
            </div>
          </div>

          <button className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center gap-2">
            <Download size={20} />
            Download Assignment File
          </button>
        </div>

        {/* Submissions */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Student Submissions</h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Roll No</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Class</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Submission Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {submissions.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{student.rollNo}</td>
                    <td className="py-3 px-4 font-medium">{student.name}</td>
                    <td className="py-3 px-4">{student.class}</td>
                    <td className="py-3 px-4">{student.submissionDate}</td>
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1 text-green-600">
                        <CheckCircle size={16} />
                        Submitted
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-[#0B5ED7] hover:underline font-medium">View</button>
                    </td>
                  </tr>
                ))}
                {pending.map((student) => (
                  <tr key={student.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{student.rollNo}</td>
                    <td className="py-3 px-4 font-medium">{student.name}</td>
                    <td className="py-3 px-4">{student.class}</td>
                    <td className="py-3 px-4">-</td>
                    <td className="py-3 px-4">
                      <span className="flex items-center gap-1 text-red-600">
                        <XCircle size={16} />
                        Pending
                      </span>
                    </td>
                    <td className="py-3 px-4">-</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </Layout>
  );
}
