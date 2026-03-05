import { Layout } from '@faculty/components/Layout';
import { FileBarChart, Download, TrendingUp, Users, BookOpen, FileText } from 'lucide-react';
import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { subjectMarksData, monthlyActivityData, students, assignments, studyMaterials } from '@faculty/data/mockData';

export default function Reports() {
  // Calculate statistics
  const totalStudents = students.length;
  const totalAssignments = assignments.length;
  const totalMaterials = studyMaterials.length;
  const avgAttendance = 85;

  return (
    <Layout title="Reports & Analytics">
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Reports & Analytics</h2>
            <p className="text-gray-600 mt-1">Comprehensive overview of academic data</p>
          </div>
          <button className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center gap-2">
            <Download size={20} />
            Export Report
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Total Students</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{totalStudents}</h3>
              </div>
              <Users className="text-[#0B5ED7]" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Assignments</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{totalAssignments}</h3>
              </div>
              <FileText className="text-[#F59E0B]" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Study Materials</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{totalMaterials}</h3>
              </div>
              <BookOpen className="text-[#10B981]" size={32} />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-medium">Avg Attendance</p>
                <h3 className="text-3xl font-bold text-gray-800 mt-2">{avgAttendance}%</h3>
              </div>
              <TrendingUp className="text-[#8B5CF6]" size={32} />
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Subject Performance */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-6">
              <FileBarChart className="text-[#0B5ED7]" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Subject-wise Performance</h3>
            </div>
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

          {/* Activity Trend */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center gap-3 mb-6">
              <TrendingUp className="text-[#10B981]" size={24} />
              <h3 className="text-xl font-bold text-gray-800">Monthly Activity Trend</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={monthlyActivityData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="month" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="materials" stroke="#0B5ED7" strokeWidth={3} name="Materials" />
                <Line type="monotone" dataKey="assignments" stroke="#10B981" strokeWidth={3} name="Assignments" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Stats */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Performance Summary</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="border-l-4 border-[#0B5ED7] pl-4">
              <h4 className="font-semibold text-gray-700 mb-2">Academic Performance</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Average Class Score: 84%</li>
                <li>• Top Performer: Priya Sharma (92%)</li>
                <li>• Students Above 90%: 3</li>
              </ul>
            </div>

            <div className="border-l-4 border-[#10B981] pl-4">
              <h4 className="font-semibold text-gray-700 mb-2">Engagement Metrics</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Assignment Submission Rate: 87%</li>
                <li>• Material Downloads: 245</li>
                <li>• Active Students: 14/15</li>
              </ul>
            </div>

            <div className="border-l-4 border-[#F59E0B] pl-4">
              <h4 className="font-semibold text-gray-700 mb-2">Recent Activity</h4>
              <ul className="space-y-2 text-sm text-gray-600">
                <li>• Materials Uploaded: 7</li>
                <li>• Assignments Created: 5</li>
                <li>• Last Updated: Today</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
