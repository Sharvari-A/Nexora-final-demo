import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, FileText, ArrowLeft, X } from 'lucide-react';
import { subjects } from '@faculty/data/mockData';
import { toast } from 'sonner';

export default function CreateAssignment() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '',
    subject: '',
    description: '',
    startDate: '',
    dueDate: '',
  });
  
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileErrors, setFileErrors] = useState<string[]>([]);
  const [dateError, setDateError] = useState('');
  const [formErrors, setFormErrors] = useState({
    title: '',
    subject: '',
    startDate: '',
    dueDate: '',
  });

  // File validation
  const validateFiles = (files: FileList | null): boolean => {
    if (!files || files.length === 0) {
      setFileErrors([]);
      setSelectedFiles([]);
      return true;
    }

    const errors: string[] = [];
    const allowedFormats = ['pdf', 'doc', 'docx', 'ppt', 'pptx'];
    const maxFileSize = 1 * 1024 * 1024; // 1 MB in bytes
    const maxFiles = 3;

    // Check max files
    if (files.length > maxFiles) {
      errors.push('Maximum 3 files allowed');
      setFileErrors(errors);
      return false;
    }

    // Check each file
    const filesArray = Array.from(files);
    for (const file of filesArray) {
      const extension = file.name.split('.').pop()?.toLowerCase() || '';
      
      // Check format
      if (!allowedFormats.includes(extension)) {
        errors.push(`Unsupported file format: ${file.name}`);
      }
      
      // Check size
      if (file.size > maxFileSize) {
        errors.push(`File size should not exceed 1 MB: ${file.name}`);
      }
    }

    if (errors.length > 0) {
      setFileErrors(errors);
      return false;
    }

    setFileErrors([]);
    setSelectedFiles(filesArray);
    return true;
  };

  // Date validation
  const validateDates = (startDate: string, dueDate: string): boolean => {
    if (startDate && dueDate) {
      const start = new Date(startDate);
      const due = new Date(dueDate);
      
      if (due <= start) {
        setDateError('Due Date must be after Start Date');
        return false;
      }
    }
    setDateError('');
    return true;
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    validateFiles(e.target.files);
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    setFileErrors([]);
  };

  const handleStartDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newStartDate = e.target.value;
    setFormData({ ...formData, startDate: newStartDate });
    validateDates(newStartDate, formData.dueDate);
  };

  const handleDueDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDueDate = e.target.value;
    setFormData({ ...formData, dueDate: newDueDate });
    validateDates(formData.startDate, newDueDate);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    const errors = {
      title: '',
      subject: '',
      startDate: '',
      dueDate: '',
    };

    // Validate required fields
    if (!formData.title.trim()) {
      errors.title = 'Assignment title is required';
    }
    if (!formData.subject) {
      errors.subject = 'Subject is required';
    }
    if (!formData.startDate) {
      errors.startDate = 'Start date is required';
    }
    if (!formData.dueDate) {
      errors.dueDate = 'Due date is required';
    }

    setFormErrors(errors);

    // Check if there are any errors
    if (errors.title || errors.subject || errors.startDate || errors.dueDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Validate dates
    if (!validateDates(formData.startDate, formData.dueDate)) {
      toast.error('Please fix date validation errors');
      return;
    }

    // Check file errors
    if (fileErrors.length > 0) {
      toast.error('Please fix file upload errors');
      return;
    }

    // Simulate creation
    toast.success('Assignment created successfully!');
    setTimeout(() => {
      navigate('/assignments');
    }, 1000);
  };

  const isFormValid = () => {
    return (
      formData.title.trim() &&
      formData.subject &&
      formData.startDate &&
      formData.dueDate &&
      !dateError &&
      fileErrors.length === 0
    );
  };

  return (
    <Layout title="Create Assignment">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/assignments')}
          className="flex items-center gap-2 text-[#0B5ED7] hover:text-[#0a4cb5] font-medium"
        >
          <ArrowLeft size={20} />
          Back to Assignments
        </button>

        {/* Create Form */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#10B981] to-[#059669] rounded-lg flex items-center justify-center">
              <Plus className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Create New Assignment</h2>
              <p className="text-gray-600">Assign work to your students</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assignment Title <span className="text-red-500">*</span>
              </label>
              <input 
                type="text"
                value={formData.title}
                onChange={(e) => {
                  setFormData({ ...formData, title: e.target.value });
                  if (formErrors.title) setFormErrors({ ...formErrors, title: '' });
                }}
                placeholder="Enter assignment title"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              />
              {formErrors.title && (
                <p className="text-red-500 text-sm mt-1">{formErrors.title}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Subject <span className="text-red-500">*</span>
              </label>
              <select 
                value={formData.subject}
                onChange={(e) => {
                  setFormData({ ...formData, subject: e.target.value });
                  if (formErrors.subject) setFormErrors({ ...formErrors, subject: '' });
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              >
                <option value="">Select Subject</option>
                {subjects.map(subject => (
                  <option key={subject.id} value={subject.name}>{subject.name}</option>
                ))}
              </select>
              {formErrors.subject && (
                <p className="text-red-500 text-sm mt-1">{formErrors.subject}</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description
              </label>
              <textarea 
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                rows={4}
                placeholder="Enter assignment description and instructions..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Start Date <span className="text-red-500">*</span>
                </label>
                <input 
                  type="date"
                  value={formData.startDate}
                  onChange={handleStartDateChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                />
                {formErrors.startDate && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.startDate}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Due Date <span className="text-red-500">*</span>
                </label>
                <input 
                  type="date"
                  value={formData.dueDate}
                  onChange={handleDueDateChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
                />
                {formErrors.dueDate && (
                  <p className="text-red-500 text-sm mt-1">{formErrors.dueDate}</p>
                )}
                {dateError && (
                  <p className="text-red-500 text-sm mt-1">{dateError}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Assignment File (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#0B5ED7] transition-colors">
                <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                <input 
                  type="file" 
                  onChange={handleFileChange}
                  className="hidden"
                  id="assignment-file"
                  accept=".pdf,.doc,.docx,.ppt,.pptx"
                  multiple
                />
                <label htmlFor="assignment-file" className="cursor-pointer">
                  <span className="text-[#0B5ED7] font-semibold hover:underline">Click to upload</span>
                  <span className="text-gray-600"> or drag and drop</span>
                </label>
                <p className="text-sm text-gray-500 mt-2">PDF, DOC, DOCX, PPT, PPTX (max. 1MB each, max 3 files)</p>
                
                {selectedFiles.length > 0 && (
                  <div className="mt-4 space-y-2">
                    {selectedFiles.map((file, index) => (
                      <div key={index} className="flex items-center justify-between bg-green-50 px-4 py-2 rounded-lg">
                        <span className="text-sm text-green-700 font-medium">{file.name} ({(file.size / 1024).toFixed(2)} KB)</span>
                        <button
                          type="button"
                          onClick={() => removeFile(index)}
                          className="text-red-600 hover:text-red-800"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                
                {fileErrors.length > 0 && (
                  <div className="mt-4 space-y-1">
                    {fileErrors.map((error, index) => (
                      <p key={index} className="text-red-500 text-sm">{error}</p>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="flex gap-4">
              <button 
                type="submit"
                disabled={!isFormValid()}
                className={`flex-1 py-3 rounded-lg font-semibold transition-shadow flex items-center justify-center gap-2 ${
                  isFormValid()
                    ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white hover:shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Plus size={20} />
                Create Assignment
              </button>
              <button 
                type="button"
                onClick={() => navigate('/assignments')}
                className="px-8 py-3 border border-gray-300 rounded-lg font-semibold text-gray-700 hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </div>
    </Layout>
  );
}