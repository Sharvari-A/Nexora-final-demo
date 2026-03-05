import React, { useState, useMemo } from 'react';
import { Download, Filter as FilterIcon, ChevronLeft, ChevronRight } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { useAppContext } from '../context/AppContext';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '../components/ui/table';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../components/ui/select';
import { toast } from 'sonner';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip } from 'recharts';

export const BusFees: React.FC = () => {
  const { busFees } = useAppContext();
  const [statusFilter, setStatusFilter] = useState('all');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredBusFees = useMemo(() => {
    return busFees.filter(bf =>
      statusFilter === 'all' || bf.status === statusFilter
    );
  }, [busFees, statusFilter]);

  const totalPages = Math.ceil(filteredBusFees.length / itemsPerPage);
  const paginatedBusFees = filteredBusFees.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const totalPending = busFees.filter(bf => bf.status === 'Pending').reduce((sum, bf) => sum + bf.amount, 0);
  const totalCollected = busFees.filter(bf => bf.status === 'Paid').reduce((sum, bf) => sum + bf.amount, 0);

  const handleDownloadReport = () => {
    toast.success('Bus fees report downloaded successfully!');
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Bus Fees Management</h1>
          <p className="text-gray-600 mt-1">Track and manage bus fee collections</p>
        </div>
        <Button className="bg-blue-600 hover:bg-blue-700" onClick={handleDownloadReport}>
          <Download className="w-4 h-4 mr-2" />
          Download Report
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Total Collected</p>
            <p className="text-3xl font-bold text-green-600 mt-2">
              ₹{totalCollected.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Total Pending</p>
            <p className="text-3xl font-bold text-red-600 mt-2">
              ₹{totalPending.toLocaleString()}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-6">
            <p className="text-sm text-gray-600">Pending Count</p>
            <p className="text-3xl font-bold text-orange-600 mt-2">
              {busFees.filter(bf => bf.status === 'Pending').length}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Filter */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <FilterIcon className="w-5 h-5 text-gray-400" />
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Paid">Paid</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student Name</TableHead>
                <TableHead>Roll Number</TableHead>
                <TableHead>Class</TableHead>
                <TableHead>Route</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Due Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginatedBusFees.map((busFee) => (
                <TableRow key={busFee.id}>
                  <TableCell className="font-medium">{busFee.studentName}</TableCell>
                  <TableCell>{busFee.rollNumber}</TableCell>
                  <TableCell>{busFee.class}</TableCell>
                  <TableCell>{busFee.route}</TableCell>
                  <TableCell>₹{busFee.amount.toLocaleString()}</TableCell>
                  <TableCell>{new Date(busFee.dueDate).toLocaleDateString('en-IN')}</TableCell>
                  <TableCell>
                    <Badge
                      className={
                        busFee.status === 'Paid'
                          ? 'bg-green-100 text-green-800'
                          : 'bg-red-100 text-red-800'
                      }
                    >
                      {busFee.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between px-6 py-4 border-t">
              <p className="text-sm text-gray-600">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{' '}
                {Math.min(currentPage * itemsPerPage, filteredBusFees.length)} of{' '}
                {filteredBusFees.length} entries
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="w-4 h-4" />
                  Previous
                </Button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <Button
                    key={page}
                    variant={currentPage === page ? 'default' : 'outline'}
                    size="sm"
                    onClick={() => setCurrentPage(page)}
                    className={currentPage === page ? 'bg-blue-600' : ''}
                  >
                    {page}
                  </Button>
                ))}
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="w-4 h-4" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Bus Fee Paid vs Pending Pie Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Bus Fee Status Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={[
                    { name: 'Paid', value: busFees.filter(bf => bf.status === 'Paid').length, color: '#10b981' },
                    { name: 'Pending', value: busFees.filter(bf => bf.status === 'Pending').length, color: '#ef4444' },
                  ]}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name}: ${value}`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {[
                    { name: 'Paid', value: busFees.filter(bf => bf.status === 'Paid').length, color: '#10b981' },
                    { name: 'Pending', value: busFees.filter(bf => bf.status === 'Pending').length, color: '#ef4444' },
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Monthly Bus Collection Bar Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Monthly Bus Fee Collection</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart
                data={[
                  { month: 'Jan', collected: 45000 },
                  { month: 'Feb', collected: 48000 },
                  { month: 'Mar', collected: 46000 },
                  { month: 'Apr', collected: 49000 },
                  { month: 'May', collected: 47000 },
                  { month: 'Jun', collected: 50000 },
                ]}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip formatter={(value) => `₹${value}`} />
                <Bar dataKey="collected" fill="#3b82f6" name="Collection Amount" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};