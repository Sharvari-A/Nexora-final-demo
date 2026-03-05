import { BookOpen, Search } from 'lucide-react';
import { useState } from 'react';

export default function SubjectsPage() {
  const [searchTerm, setSearchTerm] = useState('');

  const subjects = [
    { name: 'Mathematics', code: 'MTH101', grade: 'Grade 10' },
    { name: 'Science', code: 'SCI101', grade: 'Grade 10' },
    { name: 'English', code: 'ENG101', grade: 'Grade 10' },
    { name: 'Social Studies', code: 'SST101', grade: 'Grade 10' },
    { name: 'Information Technology', code: 'IT101', grade: 'Grade 10' },
  ];

  const filteredSubjects = subjects.filter(subject =>
    subject.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    subject.code.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-md p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-[#0B5ED7]" />
            My Subjects
          </h2>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search subjects..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSubjects.map((subject, index) => (
            <div
              key={index}
              className="border-2 border-gray-200 rounded-xl p-6 hover:border-[#0B5ED7] hover:shadow-lg transition-all cursor-pointer"
            >
              <div className="w-12 h-12 bg-gradient-to-br from-[#0B5ED7] to-[#0a4eb8] rounded-lg flex items-center justify-center mb-4">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-gray-800 mb-2">{subject.name}</h3>
              <p className="text-sm text-gray-600 mb-1">Code: {subject.code}</p>
              <p className="text-sm text-gray-600">{subject.grade}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}