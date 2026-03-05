import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { marksRecords, subjects } from '@faculty/data/mockData';
import { ClipboardList, Save, Edit2, Filter } from 'lucide-react';
import { toast } from 'sonner';

export default function Marks() {
  const [marks, setMarks] = useState(marksRecords);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValue, setEditValue] = useState('');
  const [filterSubject, setFilterSubject] = useState('All');

  const subjectOptions = ['All', ...subjects.map(s => s.name)];

  const filteredMarks = filterSubject === 'All' 
    ? marks 
    : marks.filter(m => m.subject === filterSubject);

  const handleEdit = (id: number, currentMarks: number) => {
    setEditingId(id);
    setEditValue(currentMarks.toString());
  };

  const handleSave = (id: number) => {
    const newMarks = parseInt(editValue);
    
    if (isNaN(newMarks) || newMarks < 0 || newMarks > 100) {
      toast.error('Please enter valid marks (0-100)');
      return;
    }

    setMarks(marks.map(m => m.id === id ? { ...m, marks: newMarks } : m));
    setEditingId(null);
    toast.success('Marks updated successfully!');
  };

  const getGradeColor = (percentage: number) => {
    if (percentage >= 90) return 'text-green-600';
    if (percentage >= 75) return 'text-blue-600';
    if (percentage >= 60) return 'text-yellow-600';
    if (percentage >= 40) return 'text-orange-600';
    return 'text-red-600';
  };

  return (
    <Layout title="Marks Management">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Marks Management</h2>
          <p className="text-gray-600 mt-1">View and update student marks</p>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3">
            <Filter size={20} className="text-gray-600" />
            <label className="block text-sm font-medium text-gray-700">Filter by Subject</label>
          </div>
          <select 
            value={filterSubject}
            onChange={(e) => setFilterSubject(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent mt-3"
          >
            {subjectOptions.map(subject => (
              <option key={subject} value={subject}>{subject}</option>
            ))}
          </select>
        </div>

        {/* Marks Table */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-6">
            <ClipboardList className="text-[#0B5ED7]" size={28} />
            <h3 className="text-xl font-bold text-gray-800">Student Marks</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Roll No</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Subject</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Marks</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Percentage</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Action</th>
                </tr>
              </thead>
              <tbody>
                {filteredMarks.map((record) => {
                  const percentage = Math.round((record.marks / record.maxMarks) * 100);
                  const isEditing = editingId === record.id;

                  return (
                    <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                      <td className="py-3 px-4">{record.rollNo}</td>
                      <td className="py-3 px-4 font-medium">{record.studentName}</td>
                      <td className="py-3 px-4">{record.subject}</td>
                      <td className="py-3 px-4">
                        {isEditing ? (
                          <input 
                            type="number"
                            value={editValue}
                            onChange={(e) => setEditValue(e.target.value)}
                            className="w-20 px-3 py-1 border border-gray-300 rounded focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                            min="0"
                            max="100"
                          />
                        ) : (
                          <span className="font-semibold">{record.marks}/{record.maxMarks}</span>
                        )}
                      </td>
                      <td className="py-3 px-4">
                        <span className={`font-bold ${getGradeColor(percentage)}`}>
                          {percentage}%
                        </span>
                      </td>
                      <td className="py-3 px-4">
                        {isEditing ? (
                          <div className="flex gap-2">
                            <button 
                              onClick={() => handleSave(record.id)}
                              className="bg-gradient-to-r from-[#10B981] to-[#059669] text-white px-4 py-1 rounded-lg font-medium hover:shadow-md transition-shadow flex items-center gap-1"
                            >
                              <Save size={16} />
                              Save
                            </button>
                            <button 
                              onClick={() => setEditingId(null)}
                              className="bg-gray-200 text-gray-700 px-4 py-1 rounded-lg font-medium hover:bg-gray-300 transition-colors"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <button 
                            onClick={() => handleEdit(record.id, record.marks)}
                            className="bg-[#0B5ED7] text-white px-4 py-1 rounded-lg font-medium hover:bg-[#0a4cb5] transition-colors flex items-center gap-1"
                          >
                            <Edit2 size={16} />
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

          {filteredMarks.length === 0 && (
            <div className="text-center py-12">
              <ClipboardList size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Marks Records Found</h3>
              <p className="text-gray-600">No marks records found for the selected subject.</p>
            </div>
          )}
        </div>
      </div>
    </Layout>
  );
}
