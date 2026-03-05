import { Award, Save, Edit2, Search } from 'lucide-react';
import { useState } from 'react';

interface StudentMarks {
  id: number;
  rollNo: string;
  name: string;
  subject: string;
  marks: number;
  maxMarks: number;
  isEditing: boolean;
}

export default function MarksPage() {
  const [students, setStudents] = useState<StudentMarks[]>([
    { id: 1, rollNo: 'CS2101', name: 'Amit Sharma', subject: 'Data Structures', marks: 78, maxMarks: 100, isEditing: false },
    { id: 2, rollNo: 'CS2102', name: 'Priya Singh', subject: 'Data Structures', marks: 85, maxMarks: 100, isEditing: false },
    { id: 3, rollNo: 'CS2103', name: 'Rahul Kumar', subject: 'Data Structures', marks: 72, maxMarks: 100, isEditing: false },
    { id: 4, rollNo: 'CS2104', name: 'Neha Patel', subject: 'Data Structures', marks: 90, maxMarks: 100, isEditing: false },
    { id: 5, rollNo: 'CS2105', name: 'Rohan Verma', subject: 'Data Structures', marks: 68, maxMarks: 100, isEditing: false },
    { id: 6, rollNo: 'CS2106', name: 'Anjali Gupta', subject: 'Data Structures', marks: 82, maxMarks: 100, isEditing: false },
    { id: 7, rollNo: 'CS2107', name: 'Vikram Joshi', subject: 'Data Structures', marks: 75, maxMarks: 100, isEditing: false },
    { id: 8, rollNo: 'CS2108', name: 'Sneha Reddy', subject: 'Data Structures', marks: 88, maxMarks: 100, isEditing: false },
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubject, setSelectedSubject] = useState('Data Structures');
  const [editedMarks, setEditedMarks] = useState<{ [key: number]: number }>({});
  const [showSuccess, setShowSuccess] = useState(false);

  const handleEdit = (id: number) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, isEditing: true } : s
    ));
    setEditedMarks({ ...editedMarks, [id]: students.find(s => s.id === id)?.marks || 0 });
  };

  const handleSave = (id: number) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, marks: editedMarks[id] || s.marks, isEditing: false } : s
    ));
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 2000);
  };

  const handleCancel = (id: number) => {
    setStudents(students.map(s => 
      s.id === id ? { ...s, isEditing: false } : s
    ));
  };

  const filteredStudents = students.filter(student =>
    (student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.rollNo.toLowerCase().includes(searchTerm.toLowerCase())) &&
    student.subject === selectedSubject
  );

  const getGrade = (marks: number, maxMarks: number) => {
    const percentage = (marks / maxMarks) * 100;
    if (percentage >= 90) return { grade: 'A+', color: 'text-green-600 bg-green-100' };
    if (percentage >= 80) return { grade: 'A', color: 'text-green-600 bg-green-100' };
    if (percentage >= 70) return { grade: 'B', color: 'text-blue-600 bg-blue-100' };
    if (percentage >= 60) return { grade: 'C', color: 'text-yellow-600 bg-yellow-100' };
    if (percentage >= 50) return { grade: 'D', color: 'text-orange-600 bg-orange-100' };
    return { grade: 'F', color: 'text-red-600 bg-red-100' };
  };

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Award className="w-6 h-6 text-[#0B5ED7]" />
          Marks Management
        </h2>

        {showSuccess && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            Marks saved successfully!
          </div>
        )}

        {/* Filters */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Select Subject</label>
            <select
              value={selectedSubject}
              onChange={(e) => setSelectedSubject(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
            >
              <option>Data Structures</option>
              <option>DBMS</option>
              <option>Java Programming</option>
              <option>Web Development</option>
              <option>Computer Networks</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Search Student</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search by name or roll number..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              />
            </div>
          </div>
        </div>

        {/* Marks Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Roll No</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Student Name</th>
                <th className="px-4 py-3 text-left text-sm font-bold text-gray-700">Subject</th>
                <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Marks</th>
                <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Grade</th>
                <th className="px-4 py-3 text-center text-sm font-bold text-gray-700">Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredStudents.map((student) => {
                const gradeInfo = getGrade(student.marks, student.maxMarks);
                return (
                  <tr key={student.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="px-4 py-3 text-sm font-medium text-gray-800">{student.rollNo}</td>
                    <td className="px-4 py-3 text-sm text-gray-800">{student.name}</td>
                    <td className="px-4 py-3 text-sm text-gray-600">{student.subject}</td>
                    <td className="px-4 py-3 text-center">
                      {student.isEditing ? (
                        <input
                          type="number"
                          min="0"
                          max={student.maxMarks}
                          value={editedMarks[student.id] || student.marks}
                          onChange={(e) => setEditedMarks({ ...editedMarks, [student.id]: parseInt(e.target.value) || 0 })}
                          className="w-20 px-2 py-1 border border-gray-300 rounded text-center focus:ring-2 focus:ring-[#0B5ED7]"
                        />
                      ) : (
                        <span className="font-semibold text-gray-800">{student.marks}/{student.maxMarks}</span>
                      )}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold ${gradeInfo.color}`}>
                        {gradeInfo.grade}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-center">
                      {student.isEditing ? (
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => handleSave(student.id)}
                            className="px-3 py-1 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 transition-all flex items-center gap-1"
                          >
                            <Save className="w-4 h-4" />
                            Save
                          </button>
                          <button
                            onClick={() => handleCancel(student.id)}
                            className="px-3 py-1 bg-gray-400 text-white rounded-lg text-sm font-semibold hover:bg-gray-500 transition-all"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleEdit(student.id)}
                          className="px-3 py-1 bg-[#0B5ED7] text-white rounded-lg text-sm font-semibold hover:bg-[#0a4eb8] transition-all flex items-center gap-1 mx-auto"
                        >
                          <Edit2 className="w-4 h-4" />
                          Edit
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {filteredStudents.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No students found matching your search criteria.
          </div>
        )}
      </div>
    </div>
  );
}
