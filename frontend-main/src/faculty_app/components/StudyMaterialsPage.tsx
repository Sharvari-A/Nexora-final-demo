import { BookOpen, Upload, FileText, Download, Calendar } from 'lucide-react';
import { useState } from 'react';

export default function StudyMaterialsPage() {
  const [materials, setMaterials] = useState([
    { id: 1, subject: 'Data Structures', fileName: 'Trees and Graphs.pdf', uploadDate: '2026-01-28', size: '2.4 MB' },
    { id: 2, subject: 'DBMS', fileName: 'SQL Queries.pdf', uploadDate: '2026-01-25', size: '1.8 MB' },
    { id: 3, subject: 'Java Programming', fileName: 'OOP Concepts.pptx', uploadDate: '2026-01-22', size: '3.2 MB' },
    { id: 4, subject: 'Web Development', fileName: 'React Basics.pdf', uploadDate: '2026-01-20', size: '2.1 MB' },
    { id: 5, subject: 'Computer Networks', fileName: 'TCP-IP Protocol.pdf', uploadDate: '2026-01-18', size: '1.5 MB' },
  ]);

  const [formData, setFormData] = useState({
    subject: '',
    description: '',
    file: null as File | null,
  });

  const [showSuccess, setShowSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.subject && formData.file) {
      const newMaterial = {
        id: materials.length + 1,
        subject: formData.subject,
        fileName: formData.file.name,
        uploadDate: new Date().toISOString().split('T')[0],
        size: (formData.file.size / (1024 * 1024)).toFixed(1) + ' MB',
      };
      setMaterials([newMaterial, ...materials]);
      setFormData({ subject: '', description: '', file: null });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Upload Material Form */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <Upload className="w-6 h-6 text-[#0B5ED7]" />
          Upload Study Material
        </h2>
        
        {showSuccess && (
          <div className="mb-4 p-4 bg-green-100 border border-green-400 text-green-700 rounded-lg">
            Material uploaded successfully!
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Subject *</label>
              <select
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                required
              >
                <option value="">Select Subject</option>
                <option>Data Structures</option>
                <option>DBMS</option>
                <option>Java Programming</option>
                <option>Web Development</option>
                <option>Computer Networks</option>
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">Upload File *</label>
              <input
                type="file"
                onChange={(e) => setFormData({ ...formData, file: e.target.files?.[0] || null })}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                accept=".pdf,.ppt,.pptx,.doc,.docx"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              rows={3}
              placeholder="Brief description of the material..."
            />
          </div>

          <button
            type="submit"
            className="px-6 py-3 bg-gradient-to-r from-[#0B5ED7] to-[#0a4eb8] text-white rounded-lg font-semibold hover:shadow-lg transition-all"
          >
            Upload Material
          </button>
        </form>
      </div>

      {/* Uploaded Materials List */}
      <div className="bg-white rounded-xl shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-[#0B5ED7]" />
          Uploaded Materials ({materials.length})
        </h2>

        <div className="space-y-3">
          {materials.map((material) => (
            <div
              key={material.id}
              className="border border-gray-200 rounded-lg p-4 hover:border-[#0B5ED7] hover:shadow-md transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 flex-1">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <FileText className="w-6 h-6 text-[#0B5ED7]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{material.fileName}</h3>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                      <span className="font-medium text-[#0B5ED7]">{material.subject}</span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {material.uploadDate}
                      </span>
                      <span>{material.size}</span>
                    </div>
                  </div>
                </div>
                <button className="p-2 text-[#0B5ED7] hover:bg-blue-50 rounded-lg transition-all">
                  <Download className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
