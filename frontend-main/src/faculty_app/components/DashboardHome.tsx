import { BookOpen, Users, FileText, Bus, Upload, Calendar, TrendingUp } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface DashboardHomeProps {
  onNavigate: (page: string) => void;
}

export default function DashboardHome({ onNavigate }: DashboardHomeProps) {
  // Mock data for charts
  const monthlyActivityData = [
    { month: 'Jan', materials: 12, assignments: 8 },
    { month: 'Feb', materials: 19, assignments: 12 },
    { month: 'Mar', materials: 15, assignments: 10 },
    { month: 'Apr', materials: 22, assignments: 15 },
    { month: 'May', materials: 18, assignments: 11 },
    { month: 'Jun', materials: 25, assignments: 18 },
  ];

  const marksData = [
    { subject: 'DS', marks: 78 },
    { subject: 'DBMS', marks: 85 },
    { subject: 'Java', marks: 72 },
    { subject: 'Web Dev', marks: 90 },
    { subject: 'Network', marks: 68 },
  ];

  const busFeeData = [
    { name: 'Paid', value: 145, color: '#10b981' },
    { name: 'Unpaid', value: 35, color: '#ef4444' },
  ];

  const assignmentStatusData = [
    { name: 'Submitted', value: 120, color: '#10b981' },
    { name: 'Pending', value: 45, color: '#fbbf24' },
    { name: 'Late', value: 15, color: '#ef4444' },
  ];

  const attendanceData = [
    { name: 'Present', value: 165, color: '#10b981' },
    { name: 'Absent', value: 15, color: '#ef4444' },
  ];

  const overviewCards = [
    { 
      title: 'Total Subjects', 
      value: '5', 
      icon: BookOpen, 
      color: 'from-blue-500 to-blue-600',
      page: 'subjects' 
    },
    { 
      title: 'Total Students', 
      value: '180', 
      icon: Users, 
      color: 'from-green-500 to-green-600',
      page: 'students' 
    },
    { 
      title: 'Assignments Uploaded', 
      value: '24', 
      icon: FileText, 
      color: 'from-purple-500 to-purple-600',
      page: 'assignments' 
    },
    { 
      title: 'Pending Bus Fees', 
      value: '35', 
      icon: Bus, 
      color: 'from-red-500 to-red-600',
      page: 'pending-fees' 
    },
  ];

  return (
    <div className="space-y-6">
      {/* Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {overviewCards.map((card, index) => {
          const Icon = card.icon;
          return (
            <div
              key={index}
              onClick={() => onNavigate(card.page)}
              className="bg-white rounded-xl shadow-md p-6 cursor-pointer hover:shadow-xl transition-all transform hover:-translate-y-1"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-600 text-sm font-medium">{card.title}</p>
                  <p className="text-3xl font-bold text-gray-800 mt-2">{card.value}</p>
                </div>
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Activity Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-[#0B5ED7]" />
            Monthly Activity
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={monthlyActivityData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="materials" stroke="#0B5ED7" strokeWidth={2} name="Materials" />
              <Line type="monotone" dataKey="assignments" stroke="#10b981" strokeWidth={2} name="Assignments" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Marks Performance Chart */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Subject-wise Average Marks</h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={marksData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="subject" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="marks" fill="#0B5ED7" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Bus Fee Status */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Bus Fee Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={busFeeData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {busFeeData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {/* Assignment Status */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Assignment Status</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={assignmentStatusData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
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

        {/* Attendance Overview */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">Attendance Overview</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={attendanceData}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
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
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upload Study Material */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Upload className="w-5 h-5 text-[#0B5ED7]" />
            Upload Study Material
          </h3>
          <div className="space-y-4">
            <select className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent">
              <option>Select Subject</option>
              <option>Data Structures</option>
              <option>DBMS</option>
              <option>Java Programming</option>
              <option>Web Development</option>
            </select>
            <input 
              type="file" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg"
            />
            <button 
              onClick={() => onNavigate('materials')}
              className="w-full bg-gradient-to-r from-[#0B5ED7] to-[#0a4eb8] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Upload Material
            </button>
          </div>
        </div>

        {/* Create Assignment */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#0B5ED7]" />
            Create Assignment
          </h3>
          <div className="space-y-4">
            <input 
              type="text" 
              placeholder="Assignment Title"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
            />
            <input 
              type="date" 
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
            />
            <button 
              onClick={() => onNavigate('assignments')}
              className="w-full bg-gradient-to-r from-[#0B5ED7] to-[#0a4eb8] text-white py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Create Assignment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
