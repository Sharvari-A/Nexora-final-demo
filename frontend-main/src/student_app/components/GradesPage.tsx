import { useState } from 'react';
import { ArrowLeft, TrendingUp, Award } from 'lucide-react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface Subject {
  id: string;
  name: string;
  grade: string;
  marks: number;
  maxMarks: number;
  percentage: number;
}

interface GradesPageProps {
  onBack: () => void;
}

export default function GradesPage({ onBack }: GradesPageProps) {
  const [selectedSemester, setSelectedSemester] = useState('Semester 5');
  const [selectedYear, setSelectedYear] = useState('2025-2026');

  const subjects: Subject[] = [
    { id: '1', name: 'Data Structures', grade: 'A', marks: 85, maxMarks: 100, percentage: 85 },
    { id: '2', name: 'Web Development', grade: 'A-', marks: 82, maxMarks: 100, percentage: 82 },
    { id: '3', name: 'Database Systems', grade: 'A', marks: 88, maxMarks: 100, percentage: 88 },
    { id: '4', name: 'Machine Learning', grade: 'B+', marks: 78, maxMarks: 100, percentage: 78 },
    { id: '5', name: 'Operating Systems', grade: 'A-', marks: 81, maxMarks: 100, percentage: 81 },
    { id: '6', name: 'Software Engineering', grade: 'A', marks: 86, maxMarks: 100, percentage: 86 }
  ];

  const performanceData = [
    { month: 'Aug', percentage: 75 },
    { month: 'Sep', percentage: 78 },
    { month: 'Oct', percentage: 82 },
    { month: 'Nov', percentage: 80 },
    { month: 'Dec', percentage: 84 },
    { month: 'Jan', percentage: 83 },
  ];

  const subjectChartData = subjects.map(subject => ({
    name: subject.name.split(' ').slice(0, 2).join(' '),
    percentage: subject.percentage
  }));

  const totalMarks = subjects.reduce((sum, subject) => sum + subject.marks, 0);
  const totalMaxMarks = subjects.reduce((sum, subject) => sum + subject.maxMarks, 0);
  const overallPercentage = ((totalMarks / totalMaxMarks) * 100).toFixed(1);

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return '#43A047';
    if (grade.startsWith('B')) return '#42A5F5';
    if (grade.startsWith('C')) return '#FFA726';
    return '#757575';
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b" style={{ borderColor: '#E0E0E0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" style={{ color: '#1A237E' }} />
            </button>
            <div>
              <h1 className="text-2xl" style={{ color: '#1A237E' }}>Grades Overview</h1>
              <p className="text-sm" style={{ color: '#757575' }}>Academic Performance</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters */}
        <div className="mb-6 flex flex-wrap gap-4">
          <div>
            <label className="block text-sm mb-2" style={{ color: '#757575' }}>Academic Year</label>
            <select
              value={selectedYear}
              onChange={(e) => setSelectedYear(e.target.value)}
              className="px-4 py-2 rounded-lg border bg-white"
              style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
            >
              <option>2025-2026</option>
              <option>2024-2025</option>
              <option>2023-2024</option>
            </select>
          </div>
          <div>
            <label className="block text-sm mb-2" style={{ color: '#757575' }}>Semester</label>
            <select
              value={selectedSemester}
              onChange={(e) => setSelectedSemester(e.target.value)}
              className="px-4 py-2 rounded-lg border bg-white"
              style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
            >
              <option>Semester 5</option>
              <option>Semester 4</option>
              <option>Semester 3</option>
              <option>Semester 2</option>
              <option>Semester 1</option>
            </select>
          </div>
        </div>

        {/* Overall Grade Card */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-6" style={{ borderLeft: '4px solid #43A047' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm mb-1" style={{ color: '#757575' }}>Overall Grade</p>
              <div className="flex items-baseline gap-3">
                <h2 className="text-5xl" style={{ color: '#1A237E' }}>A-</h2>
                <p className="text-2xl" style={{ color: '#757575' }}>{overallPercentage}%</p>
              </div>
              <p className="text-sm mt-2" style={{ color: '#757575' }}>
                GPA: 3.67 / 4.00
              </p>
            </div>
            <div className="text-center">
              <Award className="w-16 h-16 mx-auto mb-2" style={{ color: '#43A047' }} />
              <span 
                className="inline-block px-4 py-2 rounded-full text-sm text-white"
                style={{ backgroundColor: '#43A047' }}
              >
                Excellent Performance
              </span>
            </div>
          </div>
        </div>

        {/* Subject-wise Grades */}
        <div className="mb-6">
          <h3 className="text-xl mb-4" style={{ color: '#1A237E' }}>Subject-wise Grades</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {subjects.map(subject => (
              <div
                key={subject.id}
                className="bg-white rounded-lg shadow-md p-4 transition-all hover:shadow-lg"
              >
                <div className="flex items-start justify-between mb-3">
                  <h4 className="text-lg" style={{ color: '#1A237E' }}>{subject.name}</h4>
                  <span
                    className="text-xl px-3 py-1 rounded-lg text-white"
                    style={{ backgroundColor: getGradeColor(subject.grade) }}
                  >
                    {subject.grade}
                  </span>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm" style={{ color: '#757575' }}>
                    <span>Marks Obtained:</span>
                    <span style={{ color: '#1A237E' }}>{subject.marks}/{subject.maxMarks}</span>
                  </div>
                  <div className="flex justify-between text-sm" style={{ color: '#757575' }}>
                    <span>Percentage:</span>
                    <span style={{ color: '#1A237E' }}>{subject.percentage}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                    <div
                      className="h-2 rounded-full transition-all"
                      style={{
                        width: `${subject.percentage}%`,
                        backgroundColor: getGradeColor(subject.grade)
                      }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Performance Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Line Chart - Performance Over Time */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="w-5 h-5" style={{ color: '#2979FF' }} />
              <h3 className="text-lg" style={{ color: '#1A237E' }}>Performance Trend</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis dataKey="month" stroke="#757575" />
                <YAxis stroke="#757575" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Line 
                  type="monotone" 
                  dataKey="percentage" 
                  stroke="#2979FF" 
                  strokeWidth={3}
                  name="Average %"
                  dot={{ fill: '#2979FF', r: 5 }}
                  activeDot={{ r: 7 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Bar Chart - Subject Comparison */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex items-center gap-2 mb-4">
              <Award className="w-5 h-5" style={{ color: '#43A047' }} />
              <h3 className="text-lg" style={{ color: '#1A237E' }}>Subject Comparison</h3>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={subjectChartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
                <XAxis 
                  dataKey="name" 
                  stroke="#757575"
                  tick={{ fontSize: 12 }}
                  angle={-45}
                  textAnchor="end"
                  height={80}
                />
                <YAxis stroke="#757575" domain={[0, 100]} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #E0E0E0',
                    borderRadius: '8px'
                  }}
                />
                <Legend />
                <Bar 
                  dataKey="percentage" 
                  fill="#43A047"
                  name="Percentage"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </main>
    </div>
  );
}
