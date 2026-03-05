import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, FileText, ArrowLeft, X } from 'lucide-react';
import { subjects } from '@faculty/data/mockData';
import { toast } from 'sonner';

export default function UploadMaterial() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    description: '',
  });

  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [fileErrors, setFileErrors] = useState<string[]>([]);
  const [formErrors, setFormErrors] = useState({
    subject: '',
    description: '',
    files: '',
  });

  // File validation
  const validateFiles = (files: FileList | null): boolean => {
    if (!files || files.length === 0) {
      setFileErrors([]);
      setSelectedFiles([]);
      return false;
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

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const isValid = validateFiles(e.target.files);
    if (isValid && formErrors.files) {
      setFormErrors({ ...formErrors, files: '' });
    }
  };

  const removeFile = (index: number) => {
    const newFiles = selectedFiles.filter((_, i) => i !== index);
    setSelectedFiles(newFiles);
    setFileErrors([]);
    
    // Reset file input
    const fileInput = document.getElementById('file-upload') as HTMLInputElement;
    if (fileInput) {
      fileInput.value = '';
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Reset errors
    const errors = {
      subject: '',
      description: '',
      files: '',
    };

    // Validate required fields
    if (!formData.subject) {
      errors.subject = 'Subject is required';
    }
    if (!formData.description.trim()) {
      errors.description = 'Description is required';
    }
    if (selectedFiles.length === 0) {
      errors.files = 'At least one file is required';
    }

    setFormErrors(errors);

    // Check if there are any errors
    if (errors.subject || errors.description || errors.files) {
      toast.error('Please fill in all required fields');
      return;
    }

    // Check file errors
    if (fileErrors.length > 0) {
      toast.error('Please fix file upload errors');
      return;
    }

    // Simulate upload
    toast.success('Study material uploaded successfully!');
    setTimeout(() => {
      navigate('/study-materials');
    }, 1000);
  };

  const isFormValid = () => {
    return (
      formData.subject &&
      formData.description.trim() &&
      selectedFiles.length > 0 &&
      fileErrors.length === 0
    );
  };

  return (
    <Layout title="Upload Study Material">
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/study-materials')}
          className="flex items-center gap-2 text-[#0B5ED7] hover:text-[#0a4cb5] font-medium"
        >
          <ArrowLeft size={20} />
          Back to Study Materials
        </button>

        {/* Upload Form */}
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-gradient-to-br from-[#0B5ED7] to-[#0a4cb5] rounded-lg flex items-center justify-center">
              <Upload className="text-white" size={24} />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Upload Study Material</h2>
              <p className="text-gray-600">Share educational resources with your students</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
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
                File Upload <span className="text-red-500">*</span>
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center hover:border-[#0B5ED7] transition-colors">
                <FileText size={48} className="mx-auto text-gray-400 mb-4" />
                <input 
                  type="file" 
                  onChange={handleFileChange}
                  className="hidden"
                  id="file-upload"
                  accept=".pdf,.ppt,.pptx,.doc,.docx"
                  multiple
                />
                <label htmlFor="file-upload" className="cursor-pointer">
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
                
                {formErrors.files && selectedFiles.length === 0 && (
                  <p className="text-red-500 text-sm mt-2">{formErrors.files}</p>
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea 
                value={formData.description}
                onChange={(e) => {
                  setFormData({ ...formData, description: e.target.value });
                  if (formErrors.description) setFormErrors({ ...formErrors, description: '' });
                }}
                rows={4}
                placeholder="Add a brief description about this material..."
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              />
              {formErrors.description && (
                <p className="text-red-500 text-sm mt-1">{formErrors.description}</p>
              )}
            </div>

            <div className="flex gap-4">
              <button 
                type="submit"
                disabled={!isFormValid()}
                className={`flex-1 py-3 rounded-lg font-semibold transition-shadow flex items-center justify-center gap-2 ${
                  isFormValid()
                    ? 'bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white hover:shadow-lg'
                    : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                }`}
              >
                <Upload size={20} />
                Upload Material
              </button>
              <button 
                type="button"
                onClick={() => navigate('/study-materials')}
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