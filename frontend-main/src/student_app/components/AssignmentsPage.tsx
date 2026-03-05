import { useState } from 'react';
import { ArrowLeft, FileText, X, CheckCircle } from 'lucide-react';

interface Assignment {
  id: string;
  subject: string;
  title: string;
  description: string;
  fullDescription: string;
  submissionInstructions: string;
  dueDate: string;
  maxMarks: number;
  status: 'pending' | 'urgent' | 'completed';
  daysRemaining: number;
}

interface AssignmentsPageProps {
  onBack: () => void;
  onAssignmentSubmit: (id: string) => void;
}

export default function AssignmentsPage({ onBack, onAssignmentSubmit }: AssignmentsPageProps) {
  const [assignments, setAssignments] = useState<Assignment[]>([
    {
      id: '1',
      subject: 'Data Structures',
      title: 'Binary Tree Implementation',
      description: 'Implement binary search tree with insert, delete, and search operations',
      fullDescription: 'Create a complete binary search tree implementation in Java or Python. The implementation should include methods for insertion, deletion, searching, and tree traversal (in-order, pre-order, and post-order). Include proper error handling and edge cases.',
      submissionInstructions: 'Submit your code file along with a report document explaining your approach. Include test cases and time complexity analysis. Use the assignment submission portal to upload your files.',
      dueDate: 'Feb 10, 2026',
      maxMarks: 50,
      status: 'urgent',
      daysRemaining: 5
    },
    {
      id: '2',
      subject: 'Web Development',
      title: 'Responsive Portfolio Website',
      description: 'Create a fully responsive personal portfolio using HTML, CSS, and JavaScript',
      fullDescription: 'Design and develop a professional portfolio website that showcases your skills, projects, and contact information. The website must be fully responsive and work across different devices and screen sizes.',
      submissionInstructions: 'Host your website on GitHub Pages or Netlify and submit the live URL along with the GitHub repository link. Include a README file with setup instructions.',
      dueDate: 'Feb 12, 2026',
      maxMarks: 40,
      status: 'pending',
      daysRemaining: 7
    },
    {
      id: '3',
      subject: 'Database Systems',
      title: 'SQL Query Optimization',
      description: 'Optimize given SQL queries and explain performance improvements',
      fullDescription: 'Analyze the provided set of SQL queries and optimize them for better performance. Create indexes where necessary and explain the reasoning behind each optimization. Compare execution times before and after optimization.',
      submissionInstructions: 'Submit a document containing the original queries, optimized queries, execution plans, and performance comparison. Include screenshots of query execution times.',
      dueDate: 'Feb 15, 2026',
      maxMarks: 45,
      status: 'pending',
      daysRemaining: 10
    },
    {
      id: '4',
      subject: 'Machine Learning',
      title: 'Linear Regression Model',
      description: 'Build a linear regression model to predict house prices',
      fullDescription: 'Using the provided housing dataset, build and train a linear regression model to predict house prices. Perform data preprocessing, feature selection, and model evaluation. Compare your results with other regression techniques.',
      submissionInstructions: 'Submit a Jupyter notebook with your code, visualizations, and analysis. Include a brief report summarizing your findings and model performance metrics.',
      dueDate: 'Feb 8, 2026',
      maxMarks: 60,
      status: 'urgent',
      daysRemaining: 3
    },
    {
      id: '5',
      subject: 'Operating Systems',
      title: 'CPU Scheduling Algorithms',
      description: 'Implement and compare FCFS, SJF, and Round Robin scheduling algorithms',
      fullDescription: 'Write a program that simulates different CPU scheduling algorithms including First Come First Serve (FCFS), Shortest Job First (SJF), and Round Robin. Generate random processes and compare the average waiting time and turnaround time for each algorithm.',
      submissionInstructions: 'Submit your source code along with sample outputs showing the comparison of different algorithms. Include a report analyzing the results.',
      dueDate: 'Feb 18, 2026',
      maxMarks: 50,
      status: 'pending',
      daysRemaining: 13
    },
    {
      id: '6',
      subject: 'Software Engineering',
      title: 'UML Diagrams for Library Management',
      description: 'Create complete UML diagrams for a library management system',
      fullDescription: 'Design a library management system using UML diagrams. Create use case diagrams, class diagrams, sequence diagrams, and activity diagrams. Ensure all diagrams follow proper UML notation and clearly represent the system requirements.',
      submissionInstructions: 'Submit your diagrams in PDF format. You can use tools like Lucidchart, Draw.io, or any UML modeling tool. Include a brief description for each diagram.',
      dueDate: 'Feb 14, 2026',
      maxMarks: 35,
      status: 'pending',
      daysRemaining: 9
    }
  ]);

  const [selectedAssignment, setSelectedAssignment] = useState<Assignment | null>(null);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [submittedAssignmentTitle, setSubmittedAssignmentTitle] = useState('');

  const handleViewDetails = (assignment: Assignment) => {
    setSelectedAssignment(assignment);
  };

  const handleCloseModal = () => {
    setSelectedAssignment(null);
  };

  const handleSubmit = (assignment: Assignment) => {
    // Update assignment status
    setAssignments(prev => prev.map(a => 
      a.id === assignment.id ? { ...a, status: 'completed' as const } : a
    ));
    
    // Show success message
    setSubmittedAssignmentTitle(assignment.title);
    setShowSuccessMessage(true);
    
    // Close modal
    setSelectedAssignment(null);
    
    // Notify parent component
    onAssignmentSubmit(assignment.id);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
      // Remove completed assignment from list
      setAssignments(prev => prev.filter(a => a.id !== assignment.id));
    }, 3000);
  };

  const pendingAssignments = assignments.filter(a => a.status !== 'completed');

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
              <h1 className="text-2xl" style={{ color: '#1A237E' }}>Assignments</h1>
              <p className="text-sm" style={{ color: '#757575' }}>{pendingAssignments.length} pending assignments</p>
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
            <div>
              <p className="font-medium" style={{ color: '#1A237E' }}>Assignment submitted successfully!</p>
              <p className="text-sm" style={{ color: '#757575' }}>{submittedAssignmentTitle}</p>
            </div>
          </div>
        </div>
      )}

      {/* Assignments List */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-4">
          {pendingAssignments.map(assignment => (
            <div 
              key={assignment.id}
              className="bg-white rounded-lg shadow-md p-6 transition-all hover:shadow-lg"
              style={{ borderLeft: `4px solid ${assignment.status === 'urgent' ? '#E53935' : '#FFA726'}` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <p className="text-sm mb-1" style={{ color: '#757575' }}>{assignment.subject}</p>
                      <h3 className="text-xl mb-2" style={{ color: '#1A237E' }}>{assignment.title}</h3>
                    </div>
                    <span 
                      className="inline-block px-3 py-1 rounded-full text-xs text-white"
                      style={{ backgroundColor: assignment.status === 'urgent' ? '#E53935' : '#FFA726' }}
                    >
                      {assignment.status === 'urgent' ? 'Urgent' : 'Pending'}
                    </span>
                  </div>
                  <p className="text-sm mb-4" style={{ color: '#757575' }}>{assignment.description}</p>
                  
                  <div className="flex items-center gap-4 text-sm" style={{ color: '#757575' }}>
                    <div className="flex items-center gap-1">
                      <FileText className="w-4 h-4" />
                      <span>Max Marks: {assignment.maxMarks}</span>
                    </div>
                    <div>
                      <span>Due: {assignment.dueDate}</span>
                      <span className="ml-2" style={{ color: assignment.daysRemaining <= 5 ? '#E53935' : '#757575' }}>
                        ({assignment.daysRemaining} days remaining)
                      </span>
                    </div>
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <button
                    onClick={() => handleViewDetails(assignment)}
                    className="px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50"
                    style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
                  >
                    View Details
                  </button>
                  <button
                    onClick={() => handleSubmit(assignment)}
                    className="px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                    style={{ backgroundColor: '#2979FF' }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          ))}

          {pendingAssignments.length === 0 && (
            <div className="bg-white rounded-lg shadow-md p-12 text-center">
              <CheckCircle className="w-16 h-16 mx-auto mb-4" style={{ color: '#43A047' }} />
              <h3 className="text-xl mb-2" style={{ color: '#1A237E' }}>All caught up!</h3>
              <p style={{ color: '#757575' }}>You have no pending assignments at the moment.</p>
            </div>
          )}
        </div>
      </main>

      {/* Modal for View Details */}
      {selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b px-6 py-4 flex items-center justify-between" style={{ borderColor: '#E0E0E0' }}>
              <h2 className="text-xl" style={{ color: '#1A237E' }}>Assignment Details</h2>
              <button
                onClick={handleCloseModal}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5" style={{ color: '#757575' }} />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div>
                <p className="text-sm mb-1" style={{ color: '#757575' }}>Subject</p>
                <p className="text-lg" style={{ color: '#1A237E' }}>{selectedAssignment.subject}</p>
              </div>
              
              <div>
                <p className="text-sm mb-1" style={{ color: '#757575' }}>Assignment Title</p>
                <p className="text-lg" style={{ color: '#1A237E' }}>{selectedAssignment.title}</p>
              </div>
              
              <div>
                <p className="text-sm mb-2" style={{ color: '#757575' }}>Full Description</p>
                <p style={{ color: '#1A237E' }}>{selectedAssignment.fullDescription}</p>
              </div>
              
              <div>
                <p className="text-sm mb-2" style={{ color: '#757575' }}>Submission Instructions</p>
                <p style={{ color: '#1A237E' }}>{selectedAssignment.submissionInstructions}</p>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm mb-1" style={{ color: '#757575' }}>Maximum Marks</p>
                  <p className="text-lg" style={{ color: '#1A237E' }}>{selectedAssignment.maxMarks}</p>
                </div>
                <div>
                  <p className="text-sm mb-1" style={{ color: '#757575' }}>Due Date</p>
                  <p className="text-lg" style={{ color: '#1A237E' }}>{selectedAssignment.dueDate}</p>
                </div>
              </div>
              
              <div>
                <p className="text-sm mb-1" style={{ color: '#757575' }}>Time Remaining</p>
                <p className="text-lg" style={{ color: selectedAssignment.daysRemaining <= 5 ? '#E53935' : '#1A237E' }}>
                  {selectedAssignment.daysRemaining} days
                </p>
              </div>
              
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2 rounded-lg border transition-colors hover:bg-gray-50"
                  style={{ borderColor: '#E0E0E0', color: '#1A237E' }}
                >
                  Close
                </button>
                <button
                  onClick={() => handleSubmit(selectedAssignment)}
                  className="flex-1 px-4 py-2 rounded-lg text-white transition-colors hover:opacity-90"
                  style={{ backgroundColor: '#2979FF' }}
                >
                  Submit Assignment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
