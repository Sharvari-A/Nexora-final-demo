import { ArrowLeft, User, Mail, Phone, BookOpen, Calendar, Hash, Edit, Key, LogOut } from 'lucide-react';

interface ProfilePageProps {
  onBack: () => void;
}

export default function ProfilePage({ onBack }: ProfilePageProps) {
  const studentInfo = {
    name: 'Sarah Johnson',
    enrollmentNumber: 'CS2021-045',
    course: 'Bachelor of Science',
    branch: 'Computer Science',
    semester: '5th Semester',
    email: 'sarah.johnson@university.edu',
    phone: '+1 (555) 123-4567',
    bloodGroup: 'O+',
    dateOfBirth: 'March 15, 2003',
    address: '123 University Avenue, Springfield'
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: '#F5F7FA' }}>
      {/* Header */}
      <header className="bg-white shadow-sm border-b" style={{ borderColor: '#E0E0E0' }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
            >
              <ArrowLeft className="w-6 h-6" style={{ color: '#1A237E' }} />
            </button>
            <div>
              <h1 className="text-2xl" style={{ color: '#1A237E' }}>Profile</h1>
              <p className="text-sm" style={{ color: '#757575' }}>Manage your account information</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Profile Card */}
        <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-12 text-center">
            <div className="inline-block relative mb-4">
              <div
                className="w-32 h-32 rounded-full bg-white flex items-center justify-center border-4"
                style={{ borderColor: 'rgba(255, 255, 255, 0.3)' }}
              >
                <User className="w-16 h-16" style={{ color: '#2979FF' }} />
              </div>
              <button
                className="absolute bottom-0 right-0 w-10 h-10 rounded-full bg-white shadow-lg flex items-center justify-center hover:scale-110 transition-transform"
                style={{ color: '#2979FF' }}
              >
                <Edit className="w-5 h-5" />
              </button>
            </div>
            <h2 className="text-3xl text-white mb-2">{studentInfo.name}</h2>
            <p className="text-blue-100">{studentInfo.enrollmentNumber}</p>
          </div>

          {/* Profile Information */}
          <div className="p-6">
            <h3 className="text-xl mb-4" style={{ color: '#1A237E' }}>Personal Information</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <Hash className="w-4 h-4" />
                  <span>Enrollment Number</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.enrollmentNumber}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <BookOpen className="w-4 h-4" />
                  <span>Course</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.course}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <BookOpen className="w-4 h-4" />
                  <span>Branch</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.branch}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <Calendar className="w-4 h-4" />
                  <span>Semester</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.semester}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <Mail className="w-4 h-4" />
                  <span>Email</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.email}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <Phone className="w-4 h-4" />
                  <span>Phone</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.phone}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <Calendar className="w-4 h-4" />
                  <span>Date of Birth</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.dateOfBirth}</p>
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <User className="w-4 h-4" />
                  <span>Blood Group</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.bloodGroup}</p>
              </div>
            </div>

            <div className="mt-6 pt-6 border-t" style={{ borderColor: '#E0E0E0' }}>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-sm" style={{ color: '#757575' }}>
                  <Mail className="w-4 h-4" />
                  <span>Address</span>
                </div>
                <p style={{ color: '#1A237E' }}>{studentInfo.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition-all">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#E3F2FD' }}
            >
              <Edit className="w-6 h-6" style={{ color: '#2979FF' }} />
            </div>
            <div className="text-left">
              <h3 style={{ color: '#1A237E' }}>Edit Profile</h3>
              <p className="text-sm" style={{ color: '#757575' }}>Update your information</p>
            </div>
          </button>

          <button className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition-all">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FFF3E0' }}
            >
              <Key className="w-6 h-6" style={{ color: '#FFA726' }} />
            </div>
            <div className="text-left">
              <h3 style={{ color: '#1A237E' }}>Change Password</h3>
              <p className="text-sm" style={{ color: '#757575' }}>Update your password</p>
            </div>
          </button>

          <button className="bg-white rounded-lg shadow-md p-6 flex items-center gap-4 hover:shadow-lg transition-all">
            <div
              className="w-12 h-12 rounded-full flex items-center justify-center"
              style={{ backgroundColor: '#FFEBEE' }}
            >
              <LogOut className="w-6 h-6" style={{ color: '#E53935' }} />
            </div>
            <div className="text-left">
              <h3 style={{ color: '#1A237E' }}>Logout</h3>
              <p className="text-sm" style={{ color: '#757575' }}>Sign out of your account</p>
            </div>
          </button>
        </div>

        {/* Academic Summary */}
        <div className="bg-white rounded-lg shadow-md p-6 mt-6">
          <h3 className="text-xl mb-4" style={{ color: '#1A237E' }}>Academic Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#E8F5E9' }}>
              <p className="text-3xl mb-1" style={{ color: '#43A047' }}>A-</p>
              <p className="text-sm" style={{ color: '#757575' }}>Overall Grade</p>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
              <p className="text-3xl mb-1" style={{ color: '#2979FF' }}>3.67</p>
              <p className="text-sm" style={{ color: '#757575' }}>CGPA</p>
            </div>
            <div className="text-center p-4 rounded-lg" style={{ backgroundColor: '#FFF3E0' }}>
              <p className="text-3xl mb-1" style={{ color: '#FFA726' }}>92%</p>
              <p className="text-sm" style={{ color: '#757575' }}>Attendance</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
