import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { attendanceRecords, subjects } from '@faculty/data/mockData';
import { UserCheck, Calendar, Save, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@faculty/components/ui/alert-dialog';

export default function Attendance() {
  const [attendance, setAttendance] = useState(attendanceRecords);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [selectedSubject, setSelectedSubject] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [validationErrors, setValidationErrors] = useState({
    subject: '',
    date: '',
    attendance: '',
  });

  const handleToggle = (id: number) => {
    setAttendance(attendance.map(record => 
      record.id === id 
        ? { ...record, status: record.status === 'present' ? 'absent' : 'present' }
        : record
    ));
    // Clear attendance validation error when user marks attendance
    if (validationErrors.attendance) {
      setValidationErrors({ ...validationErrors, attendance: '' });
    }
  };

  const handleSaveClick = () => {
    // Reset errors
    const errors = {
      subject: '',
      date: '',
      attendance: '',
    };

    // Validate subject
    if (!selectedSubject) {
      errors.subject = 'Please select a subject';
    }

    // Validate date
    if (!selectedDate) {
      errors.date = 'Please select a date';
    }

    // Check if all students have been marked (none should have undefined status)
    const unmarkedStudents = attendance.filter(a => !a.status || a.status === '');
    if (unmarkedStudents.length > 0) {
      errors.attendance = 'Please mark attendance for all students before saving';
    }

    setValidationErrors(errors);

    // Show errors
    if (errors.subject || errors.date || errors.attendance) {
      if (errors.subject) toast.error(errors.subject);
      if (errors.date) toast.error(errors.date);
      if (errors.attendance) toast.error(errors.attendance);
      return;
    }

    // All validations passed, show confirmation dialog
    setShowConfirmDialog(true);
  };

  const handleConfirmSave = () => {
    const presentCount = attendance.filter(a => a.status === 'present').length;
    const absentCount = attendance.filter(a => a.status === 'absent').length;
    
    toast.success(`Attendance saved successfully! Present: ${presentCount}, Absent: ${absentCount}`);
    setShowConfirmDialog(false);
  };

  return (
    <Layout title="Attendance Management">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Attendance Management</h2>
          <p className="text-gray-600 mt-1">Mark student attendance for classes</p>
        </div>

        {/* Date and Subject Selection */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Calendar className="inline mr-2" size={16} />
                Select Date <span className="text-red-500">*</span>
              </label>
              <input 
                type="date"
                value={selectedDate}
                onChange={(e) => {
                  setSelectedDate(e.target.value);
                  if (validationErrors.date) setValidationErrors({ ...validationErrors, date: '' });
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              />
              {validationErrors.date && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {validationErrors.date}
                </p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Select Subject <span className="text-red-500">*</span>
              </label>
              <select 
                value={selectedSubject}
                onChange={(e) => {
                  setSelectedSubject(e.target.value);
                  if (validationErrors.subject) setValidationErrors({ ...validationErrors, subject: '' });
                }}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
              >
                <option value="">Select Subject</option>
                {subjects.map(subject => (
                  <option key={subject.id} value={subject.name}>{subject.name}</option>
                ))}
              </select>
              {validationErrors.subject && (
                <p className="text-red-500 text-sm mt-1 flex items-center gap-1">
                  <AlertCircle size={14} />
                  {validationErrors.subject}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Attendance Table */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <UserCheck className="text-[#0B5ED7]" size={28} />
              <h3 className="text-xl font-bold text-gray-800">Mark Attendance</h3>
            </div>
            <div className="text-sm text-gray-600">
              <span className="font-semibold text-green-600">
                {attendance.filter(a => a.status === 'present').length} Present
              </span>
              {' | '}
              <span className="font-semibold text-red-600">
                {attendance.filter(a => a.status === 'absent').length} Absent
              </span>
            </div>
          </div>

          {validationErrors.attendance && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2 text-red-700">
              <AlertCircle size={18} />
              <p className="text-sm font-medium">{validationErrors.attendance}</p>
            </div>
          )}

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Roll No</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student Name</th>
                  <th className="text-center py-3 px-4 font-semibold text-gray-700">Attendance</th>
                </tr>
              </thead>
              <tbody>
                {attendance.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{record.rollNo}</td>
                    <td className="py-3 px-4 font-medium">{record.studentName}</td>
                    <td className="py-3 px-4">
                      <div className="flex justify-center gap-3">
                        <button
                          onClick={() => setAttendance(attendance.map(a => 
                            a.id === record.id ? { ...a, status: 'present' } : a
                          ))}
                          className={`px-6 py-2 rounded-lg font-medium transition-all ${
                            record.status === 'present'
                              ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white shadow-md'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          Present
                        </button>
                        <button
                          onClick={() => setAttendance(attendance.map(a => 
                            a.id === record.id ? { ...a, status: 'absent' } : a
                          ))}
                          className={`px-6 py-2 rounded-lg font-medium transition-all ${
                            record.status === 'absent'
                              ? 'bg-gradient-to-r from-[#EF4444] to-[#DC2626] text-white shadow-md'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          Absent
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 flex justify-end">
            <button 
              onClick={handleSaveClick}
              className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transition-shadow flex items-center gap-2"
            >
              <Save size={20} />
              Save Attendance
            </button>
          </div>
        </div>

        {/* Confirmation Dialog */}
        <AlertDialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Confirm Attendance Submission</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to save the attendance for <strong>{selectedSubject}</strong> on <strong>{selectedDate}</strong>?
                <br /><br />
                <div className="space-y-1">
                  <div className="flex justify-between">
                    <span>Present:</span>
                    <span className="font-semibold text-green-600">{attendance.filter(a => a.status === 'present').length} students</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Absent:</span>
                    <span className="font-semibold text-red-600">{attendance.filter(a => a.status === 'absent').length} students</span>
                  </div>
                </div>
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleConfirmSave}>
                Confirm & Save
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </Layout>
  );
}