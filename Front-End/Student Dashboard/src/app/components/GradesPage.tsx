import { Award, TrendingUp, BookOpen } from 'lucide-react';
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { useState } from 'react';

interface SubjectGrade {
  subject: string;
  grade: string;
  percentage: number;
  credits: number;
  color: string;
}

export function GradesPage() {
  const [selectedSemester, setSelectedSemester] = useState('Spring 2026');

  const subjects: SubjectGrade[] = [
    {
      subject: 'Data Structures',
      grade: 'A',
      percentage: 92,
      credits: 4,
      color: '#43A047',
    },
    {
      subject: 'Database Management',
      grade: 'A-',
      percentage: 88,
      credits: 3,
      color: '#43A047',
    },
    {
      subject: 'Web Development',
      grade: 'B+',
      percentage: 85,
      credits: 3,
      color: '#2979FF',
    },
    {
      subject: 'Operating Systems',
      grade: 'A',
      percentage: 91,
      credits: 4,
      color: '#43A047',
    },
    {
      subject: 'Computer Networks',
      grade: 'B+',
      percentage: 86,
      credits: 3,
      color: '#2979FF',
    },
    {
      subject: 'Software Engineering',
      grade: 'A-',
      percentage: 89,
      credits: 3,
      color: '#43A047',
    },
  ];

  const performanceData = [
    { month: 'Sep', gpa: 3.5 },
    { month: 'Oct', gpa: 3.6 },
    { month: 'Nov', gpa: 3.7 },
    { month: 'Dec', gpa: 3.8 },
    { month: 'Jan', gpa: 3.7 },
  ];

  const subjectPerformance = subjects.map((subject) => ({
    name: subject.subject.split(' ')[0],
    percentage: subject.percentage,
  }));

  const calculateGPA = () => {
    const gradePoints: { [key: string]: number } = {
      'A': 4.0,
      'A-': 3.7,
      'B+': 3.3,
      'B': 3.0,
      'B-': 2.7,
      'C+': 2.3,
      'C': 2.0,
    };

    let totalPoints = 0;
    let totalCredits = 0;

    subjects.forEach((subject) => {
      totalPoints += gradePoints[subject.grade] * subject.credits;
      totalCredits += subject.credits;
    });

    return (totalPoints / totalCredits).toFixed(2);
  };

  const calculatePercentage = () => {
    const total = subjects.reduce((sum, subject) => sum + subject.percentage, 0);
    return (total / subjects.length).toFixed(1);
  };

  const getGradeColor = (grade: string) => {
    if (grade.startsWith('A')) return '#43A047';
    if (grade.startsWith('B')) return '#2979FF';
    if (grade.startsWith('C')) return '#FFA726';
    return '#E53935';
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl mb-2" style={{ color: '#1A237E' }}>
              Academic Performance
            </h1>
            <p style={{ color: '#757575' }}>
              Track your grades and academic progress
            </p>
          </div>
          <select
            value={selectedSemester}
            onChange={(e) => setSelectedSemester(e.target.value)}
            className="px-4 py-2 rounded-lg border"
            style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
          >
            <option>Spring 2026</option>
            <option>Fall 2025</option>
            <option>Spring 2025</option>
          </select>
        </div>
      </div>

      {/* Overall Performance Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#E8F5E9' }}>
              <Award className="w-6 h-6" style={{ color: '#43A047' }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: '#757575' }}>
                Overall Grade
              </p>
              <p className="text-3xl font-semibold" style={{ color: '#43A047' }}>
                A-
              </p>
            </div>
          </div>
          <p className="text-xs" style={{ color: '#757575' }}>
            Excellent performance this semester
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
              <TrendingUp className="w-6 h-6" style={{ color: '#2979FF' }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: '#757575' }}>
                GPA
              </p>
              <p className="text-3xl font-semibold" style={{ color: '#2979FF' }}>
                {calculateGPA()}
              </p>
            </div>
          </div>
          <p className="text-xs" style={{ color: '#757575' }}>
            Grade Point Average
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#FFF3E0' }}>
              <BookOpen className="w-6 h-6" style={{ color: '#FFA726' }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: '#757575' }}>
                Percentage
              </p>
              <p className="text-3xl font-semibold" style={{ color: '#FFA726' }}>
                {calculatePercentage()}%
              </p>
            </div>
          </div>
          <p className="text-xs" style={{ color: '#757575' }}>
            Average across all subjects
          </p>
        </div>
      </div>

      {/* Performance Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* GPA Trend Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
            GPA Trend
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="month" stroke="#757575" />
              <YAxis domain={[0, 4]} stroke="#757575" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="gpa"
                stroke="#2979FF"
                strokeWidth={3}
                dot={{ fill: '#2979FF', r: 5 }}
                name="GPA"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Subject Performance Chart */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
            Subject-wise Performance
          </h3>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={subjectPerformance}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="name" stroke="#757575" />
              <YAxis domain={[0, 100]} stroke="#757575" />
              <Tooltip />
              <Legend />
              <Bar dataKey="percentage" fill="#43A047" name="Percentage" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Subject-wise Grades Table */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
          Subject-wise Grades
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr style={{ borderBottom: '2px solid #E0E0E0' }}>
                <th className="text-left py-3 px-4 text-sm" style={{ color: '#757575' }}>
                  Subject
                </th>
                <th className="text-center py-3 px-4 text-sm" style={{ color: '#757575' }}>
                  Grade
                </th>
                <th className="text-center py-3 px-4 text-sm" style={{ color: '#757575' }}>
                  Percentage
                </th>
                <th className="text-center py-3 px-4 text-sm" style={{ color: '#757575' }}>
                  Credits
                </th>
                <th className="text-right py-3 px-4 text-sm" style={{ color: '#757575' }}>
                  Progress
                </th>
              </tr>
            </thead>
            <tbody>
              {subjects.map((subject, index) => (
                <tr
                  key={index}
                  style={{ borderBottom: '1px solid #E0E0E0' }}
                  className="hover:bg-gray-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2">
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: subject.color }}
                      />
                      <span style={{ color: '#1A237E' }}>{subject.subject}</span>
                    </div>
                  </td>
                  <td className="text-center py-4 px-4">
                    <span
                      className="inline-block px-3 py-1 rounded-full font-medium"
                      style={{
                        backgroundColor: `${getGradeColor(subject.grade)}15`,
                        color: getGradeColor(subject.grade),
                      }}
                    >
                      {subject.grade}
                    </span>
                  </td>
                  <td className="text-center py-4 px-4" style={{ color: '#1A237E' }}>
                    {subject.percentage}%
                  </td>
                  <td className="text-center py-4 px-4" style={{ color: '#1A237E' }}>
                    {subject.credits}
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-24 bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{
                            width: `${subject.percentage}%`,
                            backgroundColor: subject.color,
                          }}
                        />
                      </div>
                      <span className="text-sm" style={{ color: '#757575' }}>
                        {subject.percentage}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Grade Distribution */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
          Grade Distribution
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#E8F5E9' }}>
            <p className="text-2xl font-semibold mb-1" style={{ color: '#43A047' }}>
              3
            </p>
            <p className="text-sm" style={{ color: '#757575' }}>
              A Grades
            </p>
          </div>
          <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#E8F5E9' }}>
            <p className="text-2xl font-semibold mb-1" style={{ color: '#43A047' }}>
              2
            </p>
            <p className="text-sm" style={{ color: '#757575' }}>
              A- Grades
            </p>
          </div>
          <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#E3F2FD' }}>
            <p className="text-2xl font-semibold mb-1" style={{ color: '#2979FF' }}>
              2
            </p>
            <p className="text-sm" style={{ color: '#757575' }}>
              B+ Grades
            </p>
          </div>
          <div className="p-4 rounded-lg text-center" style={{ backgroundColor: '#FFF3E0' }}>
            <p className="text-2xl font-semibold mb-1" style={{ color: '#FFA726' }}>
              0
            </p>
            <p className="text-sm" style={{ color: '#757575' }}>
              Below B
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
