import { Clock, AlertCircle, CheckCircle, FileText } from 'lucide-react';

interface Assignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  status: 'pending' | 'urgent';
  description: string;
  marks: number;
}

export function AssignmentsPage() {
  const assignments: Assignment[] = [
    {
      id: '1',
      subject: 'Data Structures',
      title: 'Binary Tree Implementation',
      dueDate: 'Jan 26, 2026',
      status: 'urgent',
      description: 'Implement a binary search tree with insert, delete, and search operations',
      marks: 30,
    },
    {
      id: '2',
      subject: 'Database Management',
      title: 'SQL Query Assignment',
      dueDate: 'Jan 28, 2026',
      status: 'pending',
      description: 'Write complex SQL queries for the given database schema',
      marks: 25,
    },
    {
      id: '3',
      subject: 'Web Development',
      title: 'Responsive Portfolio Website',
      dueDate: 'Feb 1, 2026',
      status: 'pending',
      description: 'Create a fully responsive portfolio website using HTML, CSS, and JavaScript',
      marks: 40,
    },
    {
      id: '4',
      subject: 'Operating Systems',
      title: 'Process Scheduling Algorithm',
      dueDate: 'Feb 3, 2026',
      status: 'pending',
      description: 'Implement and compare FCFS, SJF, and Round Robin scheduling algorithms',
      marks: 35,
    },
    {
      id: '5',
      subject: 'Computer Networks',
      title: 'Network Protocol Analysis',
      dueDate: 'Feb 5, 2026',
      status: 'pending',
      description: 'Analyze TCP/IP protocol behavior using Wireshark',
      marks: 30,
    },
  ];

  const getStatusStyle = (status: string) => {
    if (status === 'urgent') {
      return {
        backgroundColor: '#FFF3E0',
        color: '#E53935',
        text: 'Urgent',
        icon: <AlertCircle className="w-4 h-4" />,
      };
    }
    return {
      backgroundColor: '#E3F2FD',
      color: '#2979FF',
      text: 'Pending',
      icon: <Clock className="w-4 h-4" />,
    };
  };

  const getDaysUntilDue = (dueDate: string) => {
    const due = new Date(dueDate);
    const today = new Date('2026-01-23');
    const diffTime = due.getTime() - today.getTime();
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 0) return 'Overdue';
    if (diffDays === 0) return 'Due Today';
    if (diffDays === 1) return 'Due Tomorrow';
    return `${diffDays} days left`;
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="text-2xl mb-2" style={{ color: '#1A237E' }}>
              Assignments
            </h1>
            <p style={{ color: '#757575' }}>
              You have {assignments.length} pending assignments
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ backgroundColor: '#FFF3E0' }}>
              <AlertCircle className="w-4 h-4" style={{ color: '#E53935' }} />
              <span className="text-sm" style={{ color: '#E53935' }}>
                {assignments.filter(a => a.status === 'urgent').length} Urgent
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-lg" style={{ backgroundColor: '#E8F5E9' }}>
              <CheckCircle className="w-4 h-4" style={{ color: '#43A047' }} />
              <span className="text-sm" style={{ color: '#43A047' }}>
                12 Completed
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Assignments List */}
      <div className="space-y-4">
        {assignments.map((assignment) => {
          const statusStyle = getStatusStyle(assignment.status);
          const daysLeft = getDaysUntilDue(assignment.dueDate);
          
          return (
            <div
              key={assignment.id}
              className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow"
              style={{ borderLeft: `4px solid ${statusStyle.color}` }}
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                <div className="flex-1 space-y-3">
                  {/* Subject and Status */}
                  <div className="flex items-center gap-3 flex-wrap">
                    <div className="flex items-center gap-2 px-3 py-1 rounded-full" style={{ backgroundColor: '#E3F2FD' }}>
                      <FileText className="w-3 h-3" style={{ color: '#2979FF' }} />
                      <span className="text-xs font-medium" style={{ color: '#2979FF' }}>
                        {assignment.subject}
                      </span>
                    </div>
                    <div
                      className="flex items-center gap-1.5 px-3 py-1 rounded-full"
                      style={{ backgroundColor: statusStyle.backgroundColor, color: statusStyle.color }}
                    >
                      {statusStyle.icon}
                      <span className="text-xs font-medium">{statusStyle.text}</span>
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-lg" style={{ color: '#1A237E' }}>
                    {assignment.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm" style={{ color: '#757575' }}>
                    {assignment.description}
                  </p>

                  {/* Due Date and Marks */}
                  <div className="flex items-center gap-4 flex-wrap text-sm">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4" style={{ color: '#757575' }} />
                      <span style={{ color: '#757575' }}>Due: {assignment.dueDate}</span>
                      <span
                        className="font-medium"
                        style={{
                          color: assignment.status === 'urgent' ? '#E53935' : '#2979FF',
                        }}
                      >
                        ({daysLeft})
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span style={{ color: '#757575' }}>Marks: {assignment.marks}</span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex md:flex-col gap-2 min-w-fit">
                  <button
                    className="px-4 py-2 rounded-lg text-white text-sm font-medium hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: '#2979FF' }}
                  >
                    View Details
                  </button>
                  <button
                    className="px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-opacity"
                    style={{ backgroundColor: '#43A047', color: 'white' }}
                  >
                    Submit
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Card */}
      <div className="bg-white rounded-xl shadow-sm p-6">
        <h3 className="text-lg mb-4" style={{ color: '#1A237E' }}>
          Assignment Summary
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#FFF3E0' }}>
            <p className="text-sm mb-1" style={{ color: '#757575' }}>
              Urgent Assignments
            </p>
            <p className="text-2xl font-semibold" style={{ color: '#E53935' }}>
              {assignments.filter(a => a.status === 'urgent').length}
            </p>
          </div>
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#E3F2FD' }}>
            <p className="text-sm mb-1" style={{ color: '#757575' }}>
              Total Pending
            </p>
            <p className="text-2xl font-semibold" style={{ color: '#2979FF' }}>
              {assignments.length}
            </p>
          </div>
          <div className="p-4 rounded-lg" style={{ backgroundColor: '#E8F5E9' }}>
            <p className="text-sm mb-1" style={{ color: '#757575' }}>
              Completed
            </p>
            <p className="text-2xl font-semibold" style={{ color: '#43A047' }}>
              12
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
