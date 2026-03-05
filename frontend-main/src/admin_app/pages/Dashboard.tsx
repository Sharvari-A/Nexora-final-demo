import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Users, GraduationCap, DollarSign, Bus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useAppContext } from '../context/AppContext';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const { students, faculty, activities, busFees } = useAppContext();

  const totalFees = students.reduce((sum, s) => sum + s.paidAmount, 0);
  const pendingBusFees = busFees.filter(bf => bf.status === 'Pending').length;

  const kpiCards = [
    {
      title: 'Total Students',
      value: students.length,
      icon: Users,
      color: 'bg-blue-500',
      onClick: () => navigate('/admin/students'),
    },
    {
      title: 'Total Faculty',
      value: faculty.length,
      icon: GraduationCap,
      color: 'bg-green-500',
      onClick: () => navigate('/admin/faculty'),
    },
    {
      title: 'Total Fees Collected',
      value: `₹${(totalFees / 100000).toFixed(1)}L`,
      icon: DollarSign,
      color: 'bg-purple-500',
      onClick: () => navigate('/admin/fees'),
    },
    {
      title: 'Pending Bus Fees',
      value: pendingBusFees,
      icon: Bus,
      color: 'bg-orange-500',
      onClick: () => navigate('/admin/bus-fees?filter=pending'),
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">Dashboard</h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">Welcome to NEXORA School Management System</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <Card
              key={card.title}
              className="cursor-pointer hover:shadow-lg transition-shadow border-l-4"
              style={{ borderLeftColor: card.color.replace('bg-', '') }}
              onClick={card.onClick}
            >
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{card.title}</p>
                    <p className="text-3xl font-bold text-gray-900 mt-2">{card.value}</p>
                  </div>
                  <div className={`${card.color} p-4 rounded-full`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Fee Collection Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Fee Collection Overview</span>
            <Button variant="outline" size="sm" onClick={() => navigate('/admin/fees')}>
              View Details
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-green-500 rounded-full" />
                <span className="font-medium">Paid Students</span>
              </div>
              <span className="text-2xl font-bold text-green-700">
                {students.filter(s => s.feeStatus === 'Paid').length}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-yellow-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-yellow-500 rounded-full" />
                <span className="font-medium">Partial Payment</span>
              </div>
              <span className="text-2xl font-bold text-yellow-700">
                {students.filter(s => s.feeStatus === 'Partial').length}
              </span>
            </div>
            <div className="flex items-center justify-between p-4 bg-red-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-3 h-3 bg-red-500 rounded-full" />
                <span className="font-medium">Pending Payment</span>
              </div>
              <span className="text-2xl font-bold text-red-700">
                {students.filter(s => s.feeStatus === 'Pending').length}
              </span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span>Recent Activity</span>
            <Button variant="outline" size="sm" onClick={() => navigate('/admin/activity-log')}>
              View All
            </Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {activities.slice(0, 5).map((activity) => (
              <div
                key={activity.id}
                className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg cursor-pointer transition-colors"
                onClick={() => navigate(activity.link)}
              >
                <div className="w-2 h-2 bg-blue-500 rounded-full mt-2" />
                <div className="flex-1">
                  <p className="text-sm text-gray-900">{activity.description}</p>
                  <p className="text-xs text-gray-500 mt-1">{activity.timestamp}</p>
                </div>
                <span className="text-xs text-blue-600 font-medium">{activity.module}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};