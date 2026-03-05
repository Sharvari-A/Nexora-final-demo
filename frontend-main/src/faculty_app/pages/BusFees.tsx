import { Layout } from '@faculty/components/Layout';
import { useState } from 'react';
import { busFeesRecords } from '@faculty/data/mockData';
import { Bus, Calendar, CheckCircle, XCircle, Filter } from 'lucide-react';

export default function BusFees() {
  const [fees] = useState(busFeesRecords);
  const [filterStatus, setFilterStatus] = useState('All');

  const statusOptions = ['All', 'Paid', 'Unpaid'];

  const filteredFees = filterStatus === 'All' 
    ? fees 
    : fees.filter(f => f.status === filterStatus);

  const paidCount = fees.filter(f => f.status === 'Paid').length;
  const unpaidCount = fees.filter(f => f.status === 'Unpaid').length;
  const totalAmount = fees.reduce((sum, f) => sum + f.amount, 0);
  const collectedAmount = fees.filter(f => f.status === 'Paid').reduce((sum, f) => sum + f.amount, 0);

  return (
    <Layout title="Bus Fees Tracking">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Bus Fees Tracking</h2>
          <p className="text-gray-600 mt-1">Monitor student bus fee payments</p>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Total Students</p>
            <h3 className="text-3xl font-bold text-gray-800 mt-2">{fees.length}</h3>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Paid</p>
            <h3 className="text-3xl font-bold text-green-600 mt-2">{paidCount}</h3>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Unpaid</p>
            <h3 className="text-3xl font-bold text-red-600 mt-2">{unpaidCount}</h3>
          </div>
          <div className="bg-white rounded-xl shadow-md p-6">
            <p className="text-gray-600 text-sm font-medium">Collection Rate</p>
            <h3 className="text-3xl font-bold text-blue-600 mt-2">
              {Math.round((paidCount / fees.length) * 100)}%
            </h3>
          </div>
        </div>

        {/* Filter */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-3">
            <Filter size={20} className="text-gray-600" />
            <label className="block text-sm font-medium text-gray-700">Filter by Status</label>
          </div>
          <select 
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#0B5ED7] focus:border-transparent"
          >
            {statusOptions.map(status => (
              <option key={status} value={status}>{status}</option>
            ))}
          </select>
        </div>

        {/* Fees Table */}
        <div className="bg-white rounded-xl shadow-md p-6">
          <div className="flex items-center gap-3 mb-6">
            <Bus className="text-[#0B5ED7]" size={28} />
            <h3 className="text-xl font-bold text-gray-800">Bus Fees Records</h3>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Roll No</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Student Name</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Amount</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Due Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Payment Date</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-700">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredFees.map((record) => (
                  <tr key={record.id} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-3 px-4">{record.rollNo}</td>
                    <td className="py-3 px-4 font-medium">{record.studentName}</td>
                    <td className="py-3 px-4 font-semibold">₹{record.amount}</td>
                    <td className="py-3 px-4">
                      <div className="flex items-center gap-1 text-gray-600">
                        <Calendar size={16} />
                        {new Date(record.dueDate).toLocaleDateString()}
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      {record.paymentDate ? (
                        <div className="flex items-center gap-1 text-gray-600">
                          <Calendar size={16} />
                          {new Date(record.paymentDate).toLocaleDateString()}
                        </div>
                      ) : (
                        <span className="text-gray-400">-</span>
                      )}
                    </td>
                    <td className="py-3 px-4">
                      {record.status === 'Paid' ? (
                        <span className="flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium w-fit">
                          <CheckCircle size={16} />
                          Paid
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 px-3 py-1 bg-red-100 text-red-800 rounded-full text-sm font-medium w-fit">
                          <XCircle size={16} />
                          Unpaid
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filteredFees.length === 0 && (
            <div className="text-center py-12">
              <Bus size={48} className="mx-auto text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">No Records Found</h3>
              <p className="text-gray-600">No bus fees records found for the selected status.</p>
            </div>
          )}
        </div>

        {/* Summary */}
        <div className="bg-gradient-to-r from-[#0B5ED7] to-[#0a4cb5] rounded-xl shadow-md p-6 text-white">
          <h3 className="text-xl font-bold mb-4">Payment Summary</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-white/80 text-sm">Total Amount</p>
              <p className="text-2xl font-bold mt-1">₹{totalAmount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-white/80 text-sm">Amount Collected</p>
              <p className="text-2xl font-bold mt-1">₹{collectedAmount.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-white/80 text-sm">Pending Amount</p>
              <p className="text-2xl font-bold mt-1">₹{(totalAmount - collectedAmount).toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
