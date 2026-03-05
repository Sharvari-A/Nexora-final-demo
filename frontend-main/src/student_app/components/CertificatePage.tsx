import { useState } from 'react';
import { ArrowLeft, FileText, Download, Eye, CheckCircle, Clock } from 'lucide-react';

interface Certificate {
  id: string;
  name: string;
  description: string;
  status: 'generated' | 'pending';
  generatedDate?: string;
}

interface CertificatePageProps {
  onBack: () => void;
}

export default function CertificatePage({ onBack }: CertificatePageProps) {
  const [certificates, setCertificates] = useState<Certificate[]>([
    {
      id: '1',
      name: 'Bonafide Certificate',
      description: 'Official certificate confirming student enrollment',
      status: 'generated',
      generatedDate: 'Jan 15, 2026'
    },
    {
      id: '2',
      name: 'Fee Receipt',
      description: 'Receipt for semester fee payment',
      status: 'generated',
      generatedDate: 'Dec 20, 2025'
    },
    {
      id: '3',
      name: 'Leaving Certificate',
      description: 'Certificate for students leaving the institution',
      status: 'pending'
    }
  ]);

  const [showRequestModal, setShowRequestModal] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [showViewModal, setShowViewModal] = useState(false);

  const handleRequest = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setShowRequestModal(true);
  };

  const confirmRequest = () => {
    if (selectedCertificate) {
      // Update certificate status to pending
      setCertificates(prev =>
        prev.map(cert =>
          cert.id === selectedCertificate.id
            ? { ...cert, status: 'pending' as const }
            : cert
        )
      );

      // Show success message
      setSuccessMessage(`Certificate request submitted successfully for ${selectedCertificate.name}`);
      setShowSuccessMessage(true);
      setShowRequestModal(false);

      // Hide success message after 3 seconds
      setTimeout(() => {
        setShowSuccessMessage(false);
      }, 3000);
    }
  };

  const handleView = (certificate: Certificate) => {
    setSelectedCertificate(certificate);
    setShowViewModal(true);
  };

  const handleDownload = (certificate: Certificate) => {
    // Simulate download
    setSuccessMessage(`Downloading ${certificate.name}...`);
    setShowSuccessMessage(true);
    setTimeout(() => {
      setShowSuccessMessage(false);
    }, 2000);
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
              <h1 className="text-2xl" style={{ color: '#1A237E' }}>Certificate Generation</h1>
              <p className="text-sm" style={{ color: '#757575' }}>View, download, or request certificates</p>
            </div>
          </div>
        </div>
      </header>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="fixed top-20 left-1/2 transform -translate-x-1/2 z-50 animate-in slide-in-from-top">
          <div
            className="bg-white shadow-lg rounded-lg px-6 py-4 flex items-center gap-3 border-l-4"
            style={{ borderLeftColor: '#43A047' }}
          >
            <CheckCircle className="w-6 h-6" style={{ color: '#43A047' }} />
            <p style={{ color: '#1A237E' }}>{successMessage}</p>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map(certificate => (
            <div
              key={certificate.id}
              className="bg-white rounded-lg shadow-md p-6 transition-all hover:shadow-lg"
              style={{ borderTop: `4px solid ${certificate.status === 'generated' ? '#43A047' : '#FFA726'}` }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: certificate.status === 'generated' ? '#E8F5E9' : '#FFF3E0' }}>
                  <FileText className="w-6 h-6" style={{ color: certificate.status === 'generated' ? '#43A047' : '#FFA726' }} />
                </div>
                <span
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs text-white capitalize"
                  style={{ backgroundColor: certificate.status === 'generated' ? '#43A047' : '#FFA726' }}
                >
                  {certificate.status === 'generated' ? (
                    <>
                      <CheckCircle className="w-3 h-3" />
                      Generated
                    </>
                  ) : (
                    <>
                      <Clock className="w-3 h-3" />
                      Pending Approval
                    </>
                  )}
                </span>
              </div>

              <h3 className="text-lg mb-2" style={{ color: '#1A237E' }}>{certificate.name}</h3>
              <p className="text-sm mb-4" style={{ color: '#757575' }}>{certificate.description}</p>

              {certificate.status === 'generated' && certificate.generatedDate && (
                <p className="text-xs mb-4" style={{ color: '#757575' }}>
                  Generated on: {certificate.generatedDate}
                </p>
              )}

              <div className="flex gap-2">
                {certificate.status === 'generated' ? (
                  <>
                    <button
                      onClick={() => handleView(certificate)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50"
                      style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
                    >
                      <Eye className="w-4 h-4" />
                      View
                    </button>
                    <button
                      onClick={() => handleDownload(certificate)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                      style={{ backgroundColor: '#2979FF' }}
                    >
                      <Download className="w-4 h-4" />
                      Download
                    </button>
                  </>
                ) : (
                  <button
                    onClick={() => handleRequest(certificate)}
                    className="w-full flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                    style={{ backgroundColor: '#FFA726' }}
                  >
                    Request New
                  </button>
                )}
              </div>
            </div>
          ))}

          {/* Add New Request Card */}
          <div
            className="bg-white rounded-lg shadow-md p-6 border-2 border-dashed cursor-pointer transition-all hover:shadow-lg hover:border-solid"
            style={{ borderColor: '#E0E0E0' }}
            onClick={() => {
              setSelectedCertificate({
                id: 'new',
                name: 'Other Certificate',
                description: 'Request a custom certificate',
                status: 'pending'
              });
              setShowRequestModal(true);
            }}
          >
            <div className="flex flex-col items-center justify-center h-full text-center py-4">
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-4" style={{ backgroundColor: '#E3F2FD' }}>
                <FileText className="w-6 h-6" style={{ color: '#2979FF' }} />
              </div>
              <h3 className="text-lg mb-2" style={{ color: '#1A237E' }}>Request Other Certificate</h3>
              <p className="text-sm" style={{ color: '#757575' }}>Click to submit a new certificate request</p>
            </div>
          </div>
        </div>
      </main>

      {/* Request Modal */}
      {showRequestModal && selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
            <div className="border-b px-6 py-4" style={{ borderColor: '#E0E0E0' }}>
              <h2 className="text-xl" style={{ color: '#1A237E' }}>Request Certificate</h2>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm mb-2" style={{ color: '#757575' }}>Certificate Type</label>
                <input
                  type="text"
                  value={selectedCertificate.name}
                  readOnly={selectedCertificate.id !== 'new'}
                  className="w-full px-4 py-2 rounded-lg border"
                  style={{ borderColor: '#E0E0E0', backgroundColor: selectedCertificate.id !== 'new' ? '#F5F7FA' : 'white' }}
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm mb-2" style={{ color: '#757575' }}>Purpose (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Briefly describe the purpose for this certificate..."
                  className="w-full px-4 py-2 rounded-lg border resize-none"
                  style={{ borderColor: '#E0E0E0' }}
                />
              </div>

              <div className="p-4 rounded-lg mb-6" style={{ backgroundColor: '#FFF3E0' }}>
                <p className="text-sm" style={{ color: '#1A237E' }}>
                  Your certificate request will be reviewed by the administration. 
                  You will be notified once it's ready for download.
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setShowRequestModal(false);
                    setSelectedCertificate(null);
                  }}
                  className="flex-1 px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
                >
                  Cancel
                </button>
                <button
                  onClick={confirmRequest}
                  className="flex-1 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: '#2979FF' }}
                >
                  Submit Request
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Modal */}
      {showViewModal && selectedCertificate && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="border-b px-6 py-4 flex items-center justify-between" style={{ borderColor: '#E0E0E0' }}>
              <h2 className="text-xl" style={{ color: '#1A237E' }}>{selectedCertificate.name}</h2>
              <button
                onClick={() => setShowViewModal(false)}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" style={{ color: '#757575' }} />
              </button>
            </div>

            <div className="p-8">
              {/* Certificate Preview */}
              <div className="border-4 p-12 rounded-lg" style={{ borderColor: '#2979FF' }}>
                <div className="text-center mb-8">
                  <h1 className="text-3xl mb-4" style={{ color: '#1A237E' }}>Springfield University</h1>
                  <p className="text-lg" style={{ color: '#757575' }}>Department of Computer Science</p>
                </div>

                <div className="text-center mb-8">
                  <h2 className="text-2xl mb-4" style={{ color: '#2979FF' }}>{selectedCertificate.name}</h2>
                  <p style={{ color: '#1A237E' }}>This is to certify that</p>
                </div>

                <div className="text-center mb-8">
                  <h3 className="text-2xl mb-2" style={{ color: '#1A237E' }}>Sarah Johnson</h3>
                  <p style={{ color: '#757575' }}>Student ID: CS2021-045</p>
                </div>

                <div className="text-center mb-12">
                  <p style={{ color: '#1A237E' }}>
                    is a bonafide student of this institution, currently enrolled in 
                    Bachelor of Science in Computer Science program for the academic year 2025-2026.
                  </p>
                </div>

                <div className="flex justify-between items-end">
                  <div>
                    <p className="text-sm mb-2" style={{ color: '#757575' }}>Date: {selectedCertificate.generatedDate}</p>
                    <p className="text-sm" style={{ color: '#757575' }}>Certificate ID: BON-2026-145</p>
                  </div>
                  <div className="text-center">
                    <div className="border-t-2 pt-2" style={{ borderColor: '#1A237E' }}>
                      <p style={{ color: '#1A237E' }}>Principal's Signature</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={() => setShowViewModal(false)}
                  className="flex-1 px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    handleDownload(selectedCertificate);
                    setShowViewModal(false);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: '#2979FF' }}
                >
                  <Download className="w-4 h-4" />
                  Download PDF
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
