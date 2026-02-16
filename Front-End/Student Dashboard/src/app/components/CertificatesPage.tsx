import { FileText, Download, Eye, Send, CheckCircle, Clock } from 'lucide-react';

interface Certificate {
  id: string;
  name: string;
  type: string;
  status: 'generated' | 'pending' | 'available';
  date?: string;
  description: string;
}

export function CertificatesPage() {
  const certificates: Certificate[] = [
    {
      id: '1',
      name: 'Bonafide Certificate',
      type: 'Academic',
      status: 'generated',
      date: 'Jan 20, 2026',
      description: 'Certificate confirming student enrollment and academic standing',
    },
    {
      id: '2',
      name: 'Semester Mark Sheet',
      type: 'Academic',
      status: 'generated',
      date: 'Jan 15, 2026',
      description: 'Official mark sheet for Fall 2025 semester',
    },
    {
      id: '3',
      name: 'Fee Receipt',
      type: 'Financial',
      status: 'generated',
      date: 'Jan 10, 2026',
      description: 'Payment receipt for Spring 2026 semester fees',
    },
    {
      id: '4',
      name: 'Course Completion Certificate',
      type: 'Academic',
      status: 'pending',
      description: 'Certificate for completed elective courses',
    },
    {
      id: '5',
      name: 'Character Certificate',
      type: 'General',
      status: 'available',
      description: 'Character certificate from institution',
    },
    {
      id: '6',
      name: 'No Dues Certificate',
      type: 'Administrative',
      status: 'available',
      description: 'Certificate confirming clearance of all dues',
    },
    {
      id: '7',
      name: 'Migration Certificate',
      type: 'Administrative',
      status: 'available',
      description: 'Certificate for transferring to another institution',
    },
    {
      id: '8',
      name: 'Transcript',
      type: 'Academic',
      status: 'available',
      description: 'Official academic transcript of all semesters',
    },
  ];

  const getStatusConfig = (status: string) => {
    switch (status) {
      case 'generated':
        return {
          label: 'Generated',
          bg: '#E8F5E9',
          color: '#43A047',
          icon: <CheckCircle className="w-4 h-4" />,
        };
      case 'pending':
        return {
          label: 'Pending Approval',
          bg: '#FFF3E0',
          color: '#FFA726',
          icon: <Clock className="w-4 h-4" />,
        };
      case 'available':
        return {
          label: 'Available to Request',
          bg: '#E3F2FD',
          color: '#2979FF',
          icon: <FileText className="w-4 h-4" />,
        };
      default:
        return {
          label: 'Unknown',
          bg: '#F5F7FA',
          color: '#757575',
          icon: <FileText className="w-4 h-4" />,
        };
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'Academic':
        return { bg: '#E8F5E9', color: '#43A047' };
      case 'Financial':
        return { bg: '#FFF3E0', color: '#FFA726' };
      case 'Administrative':
        return { bg: '#E3F2FD', color: '#2979FF' };
      case 'General':
        return { bg: '#F3E5F5', color: '#9C27B0' };
      default:
        return { bg: '#F5F7FA', color: '#757575' };
    }
  };

  const generatedCerts = certificates.filter((c) => c.status === 'generated');
  const pendingCerts = certificates.filter((c) => c.status === 'pending');
  const availableCerts = certificates.filter((c) => c.status === 'available');

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl mb-2" style={{ color: '#1A237E' }}>
              Certificates
            </h1>
            <p style={{ color: '#757575' }}>
              Manage and download your academic certificates
            </p>
          </div>
          <button
            className="flex items-center gap-2 px-4 py-2 rounded-lg text-white font-medium hover:opacity-90 transition-opacity"
            style={{ backgroundColor: '#2979FF' }}
          >
            <Send className="w-4 h-4" />
            Request New Certificate
          </button>
        </div>
      </div>

      {/* Certificate Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#E8F5E9' }}>
              <CheckCircle className="w-6 h-6" style={{ color: '#43A047' }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: '#757575' }}>
                Generated
              </p>
              <p className="text-2xl font-semibold" style={{ color: '#43A047' }}>
                {generatedCerts.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#FFF3E0' }}>
              <Clock className="w-6 h-6" style={{ color: '#FFA726' }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: '#757575' }}>
                Pending
              </p>
              <p className="text-2xl font-semibold" style={{ color: '#FFA726' }}>
                {pendingCerts.length}
              </p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
              <FileText className="w-6 h-6" style={{ color: '#2979FF' }} />
            </div>
            <div>
              <p className="text-sm" style={{ color: '#757575' }}>
                Available
              </p>
              <p className="text-2xl font-semibold" style={{ color: '#2979FF' }}>
                {availableCerts.length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Generated Certificates */}
      {generatedCerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg" style={{ color: '#1A237E' }}>
            Generated Certificates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {generatedCerts.map((cert) => {
              const statusConfig = getStatusConfig(cert.status);
              const typeColor = getTypeColor(cert.type);
              return (
                <div
                  key={cert.id}
                  className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow"
                  style={{ borderLeft: `4px solid ${statusConfig.color}` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: typeColor.bg,
                            color: typeColor.color,
                          }}
                        >
                          {cert.type}
                        </span>
                        <span
                          className="flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: statusConfig.bg,
                            color: statusConfig.color,
                          }}
                        >
                          {statusConfig.icon}
                          {statusConfig.label}
                        </span>
                      </div>
                      <h4 className="text-base mb-1" style={{ color: '#1A237E' }}>
                        {cert.name}
                      </h4>
                      <p className="text-xs mb-2" style={{ color: '#757575' }}>
                        {cert.description}
                      </p>
                      {cert.date && (
                        <p className="text-xs" style={{ color: '#757575' }}>
                          Generated on: {cert.date}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 pt-3" style={{ borderTop: '1px solid #E0E0E0' }}>
                    <button
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#E3F2FD', color: '#2979FF' }}
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      className="flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition-opacity"
                      style={{ backgroundColor: '#43A047' }}
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pending Certificates */}
      {pendingCerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg" style={{ color: '#1A237E' }}>
            Pending Approval
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {pendingCerts.map((cert) => {
              const statusConfig = getStatusConfig(cert.status);
              const typeColor = getTypeColor(cert.type);
              return (
                <div
                  key={cert.id}
                  className="bg-white rounded-xl shadow-sm p-5"
                  style={{ borderLeft: `4px solid ${statusConfig.color}` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: typeColor.bg,
                            color: typeColor.color,
                          }}
                        >
                          {cert.type}
                        </span>
                        <span
                          className="flex items-center gap-1 text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: statusConfig.bg,
                            color: statusConfig.color,
                          }}
                        >
                          {statusConfig.icon}
                          {statusConfig.label}
                        </span>
                      </div>
                      <h4 className="text-base mb-1" style={{ color: '#1A237E' }}>
                        {cert.name}
                      </h4>
                      <p className="text-xs" style={{ color: '#757575' }}>
                        {cert.description}
                      </p>
                    </div>
                  </div>
                  <p
                    className="text-xs p-3 rounded-lg"
                    style={{ backgroundColor: '#FFF3E0', color: '#E65100' }}
                  >
                    Your request is being processed. You'll be notified once it's ready.
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Available Certificates */}
      {availableCerts.length > 0 && (
        <div className="space-y-4">
          <h3 className="text-lg" style={{ color: '#1A237E' }}>
            Available to Request
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {availableCerts.map((cert) => {
              const statusConfig = getStatusConfig(cert.status);
              const typeColor = getTypeColor(cert.type);
              return (
                <div
                  key={cert.id}
                  className="bg-white rounded-xl shadow-sm p-5 hover:shadow-md transition-shadow"
                  style={{ borderLeft: `4px solid ${statusConfig.color}` }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2 flex-wrap">
                        <span
                          className="text-xs px-2 py-1 rounded-full font-medium"
                          style={{
                            backgroundColor: typeColor.bg,
                            color: typeColor.color,
                          }}
                        >
                          {cert.type}
                        </span>
                      </div>
                      <h4 className="text-base mb-1" style={{ color: '#1A237E' }}>
                        {cert.name}
                      </h4>
                      <p className="text-xs" style={{ color: '#757575' }}>
                        {cert.description}
                      </p>
                    </div>
                  </div>
                  <button
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition-opacity mt-3"
                    style={{ backgroundColor: '#2979FF' }}
                  >
                    <Send className="w-4 h-4" />
                    Request Certificate
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Info Box */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg mb-3" style={{ color: '#1A237E' }}>
          Certificate Request Information
        </h3>
        <div className="space-y-2 text-sm" style={{ color: '#757575' }}>
          <p>• Certificate requests are typically processed within 2-3 business days</p>
          <p>• Some certificates may require approval from academic administration</p>
          <p>• Generated certificates can be downloaded in PDF format</p>
          <p>• For urgent requests, please contact the student services office</p>
        </div>
      </div>
    </div>
  );
}
