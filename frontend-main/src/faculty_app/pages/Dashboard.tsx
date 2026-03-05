import { Layout } from '@faculty/components/Layout';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Users, FileText, Bus, Upload, Plus } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getDashboardStats, monthlyActivityData, subjectMarksData, assignments, busFeesRecords } from '@faculty/data/mockData';

export default function Dashboard() {
  const navigate = useNavigate();
  const stats = getDashboardStats();

  // Calculate assignment status
  const assignmentStatusData = [
    { name: 'Submitted', value: assignments.reduce((sum, a) => sum + a.submissions, 0), color: '#10B981' },
    { name: 'Pending', value: assignments.reduce((sum, a) => sum + (a.totalStudents - a.submissions), 0), color: '#F59E0B' },
    { name: 'Late', value: 8, color: '#EF4444' },
  ];

  // Calculate bus fees status
  const busFeesPaid = busFeesRecords.filter(f => f.status === 'Paid').length;
  const busFeesUnpaid = busFeesRecords.filter(f => f.status === 'Unpaid').length;
  const busFeesStatusData = [
    { name: 'Paid', value: busFeesPaid, color: '#10B981' },
    { name: 'Unpaid', value: busFeesUnpaid, color: '#EF4444' },
  ];

  // Attendance data (mock)
  const attendanceData = [
    { name: 'Present', value: 85, color: '#10B981' },
    { name: 'Absent', value: 15, color: '#EF4444' },
  ];

  return (
    <Layout title="Faculty Dashboard">
      <div className="space-y-6">
        {/* Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div 
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => navigate('subjects')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Subjects</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{stats.totalSubjects}</h3>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#0B5ED7] to-[#0a4cb5] rounded-lg flex items-center justify-center">
                <BookOpen className="text-white" size={28} />
              </div>
            </div>
          </div>

          <div 
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => navigate('students')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{stats.totalStudents}</h3>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
                <Users className="text-white" size={28} />
              </div>
            </div>
          </div>

          <div 
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => navigate('assignments')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Assignments Uploaded</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{stats.assignmentsUploaded}</h3>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#F59E0B] to-[#D97706] rounded-lg flex items-center justify-center">
                <FileText className="text-white" size={28} />
              </div>
            </div>
          </div>

          <div 
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow cursor-pointer"
            onClick={() => navigate('bus-fees')}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Pending Bus Fees</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{stats.pendingBusFees}</h3>
              </div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#EF4444] to-[#DC2626] rounded-lg flex items-center justify-center">
                <Bus className="text-white" size={28} />
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Upload Study Material */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Upload Study Material</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent">
                  <option>Select Subject</option>
                  <option>Mathematics</option>
                  <option>Science</option>
                  <option>English</option>
                  <option>Social Studies</option>
                  <option>Information Technology</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">File Upload</label>
                <input 
                  type="file" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg"
                />
              </div>
              <button 
                onClick={() => navigate('upload-material')}
                className="w-full bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
              >
                <Upload size={20} />
                Upload Material
              </button>
            </div>
          </div>

          {/* Create Assignment */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Create Assignment</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Assignment Title</label>
                <input 
                  type="text" 
                  placeholder="Enter assignment title"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                <input 
                  type="date" 
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                />
              </div>
              <button 
                onClick={() => navigate('create-assignment')}
                className="w-full bg-gradient-to-r from-[#10B981] to-[#059669] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center justify-center gap-2"
              >
                <Plus size={20} />
                Create Assignment
              </button>
            </div>
          </div>
        </div>

        {/* Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Monthly Activity Line Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Monthly Activity</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="materials" stroke="#0B5ED7" strokeWidth={3} name="Materials Uploaded" />
                <Line type="monotone" dataKey="assignments" stroke="#10B981" strokeWidth={3} name="Assignments Created" />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Subject-wise Marks Bar Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Subject-wise Average Marks</h2>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectMarksData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="subject" stroke="#6b7280" />
                <YAxis stroke="#6b7280" domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="marks" fill="#0B5ED7" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Attendance Donut Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Attendance Overview</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={attendanceData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {attendanceData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Assignment Status Pie Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Assignment Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={assignmentStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {assignmentStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Bus Fees Status Chart */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Bus Fees Status</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={busFeesStatusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                  label
                >
                  {busFeesStatusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </Layout>
  );
}