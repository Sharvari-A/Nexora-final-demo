import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useAppContext } from '../context/AppContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend, LineChart, Line } from 'recharts';
import { TrendingUp, Award, Target } from 'lucide-react';

export const Results: React.FC = () => {
  const { students } = useAppContext();

  // Mock data for analytics
  const classPerformanceData = [
    { class: '8th A', average: 82, passRate: 95 },
    { class: '8th B', average: 78, passRate: 92 },
    { class: '9th A', average: 85, passRate: 97 },
    { class: '9th B', average: 80, passRate: 94 },
    { class: '10th A', average: 88, passRate: 98 },
    { class: '10th B', average: 83, passRate: 96 },
  ];

  const gradeDistribution = [
    { name: 'A+ (90-100)', value: 25, color: '#10b981' },
    { name: 'A (80-89)', value: 35, color: '#3b82f6' },
    { name: 'B (70-79)', value: 25, color: '#f59e0b' },
    { name: 'C (60-69)', value: 12, color: '#f97316' },
    { name: 'D (<60)', value: 3, color: '#ef4444' },
  ];

  const subjectPerformance = [
    { subject: 'Mathematics', average: 78 },
    { subject: 'Science', average: 82 },
    { subject: 'English', average: 85 },
    { subject: 'Social Studies', average: 80 },
    { subject: 'Hindi', average: 88 },
    { subject: 'Computer Science', average: 92 },
  ];

  const topPerformers = [
    { name: 'Rajesh Kumar', class: '10th A', percentage: 96.5, grade: 'A+' },
    { name: 'Priya Sharma', class: '10th A', percentage: 95.2, grade: 'A+' },
    { name: 'Amit Patel', class: '9th A', percentage: 94.8, grade: 'A+' },
    { name: 'Sneha Gupta', class: '10th B', percentage: 93.5, grade: 'A+' },
    { name: 'Rahul Singh', class: '9th B', percentage: 92.7, grade: 'A+' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">Result Analytics Dashboard</h1>
        <p className="text-gray-600 mt-1">View comprehensive academic performance insights</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="border-l-4 border-l-green-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Overall Pass Percentage</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">95.3%</p>
                <p className="text-xs text-green-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +2.3% from last year
                </p>
              </div>
              <div className="bg-green-100 p-4 rounded-full">
                <Target className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-blue-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Average Score</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">82.8%</p>
                <p className="text-xs text-blue-600 mt-1 flex items-center gap-1">
                  <TrendingUp className="w-3 h-3" />
                  +1.5% from last year
                </p>
              </div>
              <div className="bg-blue-100 p-4 rounded-full">
                <Award className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="border-l-4 border-l-purple-500">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600">Total Students Evaluated</p>
                <p className="text-3xl font-bold text-gray-900 mt-2">{students.length}</p>
                <p className="text-xs text-purple-600 mt-1">Across all classes</p>
              </div>
              <div className="bg-purple-100 p-4 rounded-full">
                <TrendingUp className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class-wise Performance */}
        <Card>
          <CardHeader>
            <CardTitle>Class-wise Performance Analysis</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={classPerformanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="class" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="average" fill="#3b82f6" name="Average Score" />
                <Bar dataKey="passRate" fill="#10b981" name="Pass Rate %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Grade Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Grade Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={gradeDistribution}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {gradeDistribution.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Subject-wise Analysis */}
      <Card>
        <CardHeader>
          <CardTitle>Subject-wise Result Analysis</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={subjectPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" domain={[0, 100]} />
              <YAxis dataKey="subject" type="category" width={150} />
              <Tooltip />
              <Bar dataKey="average" fill="#8b5cf6" name="Average Score %" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Top Performers */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-500" />
            Top Performing Students
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {topPerformers.map((student, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200"
              >
                <div className="flex items-center gap-4">
                  <div className="flex items-center justify-center w-10 h-10 rounded-full bg-yellow-500 text-white font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900">{student.name}</p>
                    <p className="text-sm text-gray-600">{student.class}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-yellow-700">{student.percentage}%</p>
                  <Badge className="bg-yellow-100 text-yellow-800 mt-1">
                    {student.grade}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};
