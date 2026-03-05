import { Layout } from '@faculty/components/Layout';
import { subjects } from '@faculty/data/mockData';
import { BookOpen } from 'lucide-react';

export default function SubjectsList() {
  return (
    <Layout title="Subjects">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Subjects</h2>
          <p className="text-gray-600 mt-1">All subjects you are teaching</p>
        </div>

        {/* Subjects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((subject) => (
            <div key={subject.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-[#0B5ED7] to-[#0a4cb5] rounded-lg flex items-center justify-center flex-shrink-0">
                  <BookOpen className="text-white" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-800 mb-1">{subject.name}</h3>
                  <p className="text-gray-600 mb-3">Code: {subject.code}</p>
                  <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                    {subject.grade}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </Layout>
  );
}