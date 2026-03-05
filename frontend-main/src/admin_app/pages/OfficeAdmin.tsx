import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Download, Search, Calendar } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { useAppContext, Staff } from '../context/AppContext';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';
import { toast } from 'sonner';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';

export const OfficeAdmin: React.FC = () => {
  const navigate = useNavigate();
  const { staff } = useAppContext();
  const [searchQuery, setSearchQuery] = useState('');
  const [attendanceDialogOpen, setAttendanceDialogOpen] = useState(false);
  const [selectedStaff, setSelectedStaff] = useState<Staff | null>(null);

  const filteredStaff = staff.filter(s =>
    s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.role.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDownloadReport = () => {
    toast.success('Staff report downloaded successfully!', {
      description: 'Office staff data has been exported',
    });
  };

  const handleViewAttendance = (member: Staff) => {
    setSelectedStaff(member);
    setAttendanceDialogOpen(true);
  };

  // Mock attendance data for the selected staff member
  const mockMonthlyAttendance = [
    { month: 'Jan', present: 22, absent: 1 },
    { month: 'Feb', present: 20, absent: 0 },
    { month: 'Mar', present: 23, absent: 0 },
    { month: 'Apr', present: 21, absent: 2 },
    { month: 'May', present: 22, absent: 1 },
    { month: 'Jun', present: 23, absent: 0 },
  ];

  const calculateAttendancePercentage = () => {
    const totalDays = mockMonthlyAttendance.reduce((sum, m) => sum + m.present + m.absent, 0);
    const presentDays = mockMonthlyAttendance.reduce((sum, m) => sum + m.present, 0);
    return ((presentDays / totalDays) * 100).toFixed(1);
  };

  // Mock salary data
  const staffSalaries: { [key: string]: number } = {
    '1': 45000,
    '2': 35000,
    '3': 30000,
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Office Administration</h1>
          <p className="text-gray-600 mt-1">Manage office staff and administrative tasks</p>
        </div>
        <Button
          className="bg-green-600 hover:bg-green-700"
          onClick={handleDownloadReport}
        >
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </Button>
      </div>

      <Card>
        <CardContent className="p-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              placeholder="Search by name or role..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Staff Name</TableHead>
                <TableHead>Contact Number</TableHead>
                <TableHead>Salary</TableHead>
                <TableHead>Joining Date</TableHead>
                <TableHead>Attendance Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredStaff.map((member) => (
                <TableRow key={member.id}>
                  <TableCell className="font-medium">{member.name}</TableCell>
                  <TableCell>{member.contact}</TableCell>
                  <TableCell>₹{staffSalaries[member.id]?.toLocaleString() || 'N/A'}</TableCell>
                  <TableCell>{new Date(member.joiningDate).toLocaleDateString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-800">
                      Active
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewAttendance(member)}
                    >
                      <Calendar className="w-4 h-4 mr-1" />
                      View Attendance
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Attendance Dialog */}
      <Dialog open={attendanceDialogOpen} onOpenChange={setAttendanceDialogOpen}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>
              {selectedStaff ? `Attendance - ${selectedStaff.name}` : 'Attendance Details'}
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Attendance Summary */}
            <div className="grid grid-cols-3 gap-4">
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Present</p>
                  <p className="text-2xl font-bold text-green-600">
                    {mockMonthlyAttendance.reduce((sum, m) => sum + m.present, 0)}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Total Absent</p>
                  <p className="text-2xl font-bold text-red-600">
                    {mockMonthlyAttendance.reduce((sum, m) => sum + m.absent, 0)}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4">
                  <p className="text-sm text-gray-600">Attendance %</p>
                  <p className="text-2xl font-bold text-blue-600">
                    {calculateAttendancePercentage()}%
                  </p>
                </CardContent>
              </Card>
            </div>

            {/* Monthly Attendance Chart */}
            <Card>
              <CardHeader>
                <CardTitle>Monthly Attendance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={mockMonthlyAttendance}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="month" />
                    <YAxis />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="present" fill="#10b981" name="Present Days" />
                    <Bar dataKey="absent" fill="#ef4444" name="Absent Days" />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Date-wise Attendance Table (Last 10 days) */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Attendance Records</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Check-in</TableHead>
                      <TableHead>Check-out</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {[...Array(10)].map((_, i) => {
                      const date = new Date();
                      date.setDate(date.getDate() - i);
                      const isPresent = Math.random() > 0.1; // 90% present

                      return (
                        <TableRow key={i}>
                          <TableCell>{date.toLocaleDateString('en-IN')}</TableCell>
                          <TableCell>
                            <Badge
                              className={
                                isPresent
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-red-100 text-red-800'
                              }
                            >
                              {isPresent ? 'Present' : 'Absent'}
                            </Badge>
                          </TableCell>
                          <TableCell>{isPresent ? '09:00 AM' : '-'}</TableCell>
                          <TableCell>{isPresent ? '05:30 PM' : '-'}</TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};
