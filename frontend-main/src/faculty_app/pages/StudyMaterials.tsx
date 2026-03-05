import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { studyMaterials } from '@faculty/data/mockData';
import { FileText, Download, Calendar, BookOpen, Plus } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function StudyMaterials() {
  const navigate = useNavigate();
  const [materials, setMaterials] = useState(studyMaterials);
  const [filterSubject, setFilterSubject] = useState('All');

  const subjects = ['All', ...Array.from(new Set(studyMaterials.map(m => m.subject)))];

  const filteredMaterials = filterSubject === 'All' 
    ? materials 
    : materials.filter(m => m.subject === filterSubject);

  return (
    <Layout title="Study Materials">
      <div className="space-y-6">
        {/* Header with Filter and Upload Button */}
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Study Materials Library</h2>
            <p className="text-gray-600 mt-1">View and manage uploaded study materials</p>
          </div>
          <button 
            onClick={() => navigate('/upload-material')}
            className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center gap-2"
          >
            <Plus size={20} />
            Upload Material
          </button>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Filter by Subject</label>
          <select 
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
          >
            {subjects.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        {/* Materials List */}
        <div className="grid grid-cols-1 gap-4">
          {filteredMaterials.map((material) => (
            <div key={material.id} className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#0B5ED7] to-[#0a4cb5] rounded-lg flex items-center justify-center">
                    <FileText className="text-white" size={24} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-gray-800">{material.fileName}</h3>
                    <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                      <div className="flex items-center gap-1">
                        <BookOpen size={16} />
                        <span>{material.subject}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar size={16} />
                        <span>{new Date(material.uploadDate).toLocaleDateString()}</span>
                      </div>
                      <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-xs font-medium">
                        {material.fileType}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white px-4 py-2 rounded-lg font-medium hover:shadow-md transition-shadow flex items-center gap-2">
                  <Download size={18} />
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredMaterials.length === 0 && (
          <div className="bg-white rounded-xl shadow-md p-12 text-center">
            <FileText size={48} className="mx-auto text-gray-400 mb-4" />
            <h3 className="text-xl font-bold text-gray-800 mb-2">No Materials Found</h3>
            <p className="text-gray-600">No study materials found for the selected subject.</p>
          </div>
        )}
      </div>
    </Layout>
  );
}
