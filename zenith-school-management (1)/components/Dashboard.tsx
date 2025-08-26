
import React, { useEffect, useState } from 'react';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { api } from '../services/mockApi';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, LineChart, Line, CartesianGrid } from 'recharts';
import { Link } from 'react-router-dom';
import { ApproveIcon, StaffIcon, MoneyIcon, AddUserIcon } from './icons';

const Card: React.FC<{ title: string; children: React.ReactNode; className?: string }> = ({ title, children, className }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 ${className}`}>
    <h3 className="text-lg font-semibold text-gray-700 mb-4">{title}</h3>
    <div>{children}</div>
  </div>
);

const StatCard: React.FC<{ title: string; value: string | number; icon: React.ReactNode }> = ({ title, value, icon }) => (
    <div className="bg-white rounded-xl shadow-md p-5 flex items-center space-x-4">
        <div className="bg-brand-100 p-3 rounded-full">{icon}</div>
        <div>
            <p className="text-gray-500 text-sm">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);

const StudentDashboard: React.FC = () => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <Card title="Upcoming Assignments">
      <p className="text-gray-600">Algebra Chapter 5 is due soon!</p>
    </Card>
    <Card title="Recent Announcements">
      <p className="text-gray-600">School sports day on Oct 30th. Get ready!</p>
    </Card>
  </div>
);

const TeacherDashboard: React.FC = () => (
   <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
    <Card title="Today's Schedule">
      <ul className="space-y-2 text-gray-600">
        <li>10:00 AM - Class 10-A (Mathematics)</li>
        <li>11:00 AM - Class 9-B (Mathematics)</li>
        <li>01:00 PM - Staff Meeting</li>
      </ul>
    </Card>
    <Card title="Pending Tasks">
       <p className="text-gray-600">Grade papers for Class 10-A midterm.</p>
    </Card>
  </div>
);

const PrincipalDashboard: React.FC = () => {
    // In a real app, this data would be fetched
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <Link to="/principal/leave-approvals">
             <StatCard title="Pending Leave Requests" value={1} icon={<ApproveIcon className="w-6 h-6 text-brand-600" />} />
           </Link>
           <Link to="/principal/staff-monitor">
             <StatCard title="Teachers on Duty" value={5} icon={<StaffIcon className="w-6 h-6 text-brand-600" />} />
           </Link>
           <Link to="/principal/reports">
             <StatCard title="Overall Attendance" value="96%" icon={<StaffIcon className="w-6 h-6 text-brand-600" />} />
           </Link>
        </div>
    )
};

const AdminDashboard: React.FC = () => {
     return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
           <Link to="/admin/user-management">
            <StatCard title="Total Students" value={153} icon={<AddUserIcon className="w-6 h-6 text-brand-600" />} />
           </Link>
           <Link to="/admin/financials">
             <StatCard title="Fees Pending" value="$5,600" icon={<MoneyIcon className="w-6 h-6 text-brand-600" />} />
           </Link>
           <Link to="/admin/notice-management">
            <StatCard title="Active Notices" value={3} icon={<ApproveIcon className="w-6 h-6 text-brand-600" />} />
           </Link>
        </div>
    )
};

const OwnerDashboard: React.FC = () => {
    const [analytics, setAnalytics] = useState<any>(null);
    useEffect(() => {
        api.getSchoolAnalytics().then(setAnalytics);
    }, []);

    const incomeExpenseData = [
        { name: 'Income', value: analytics?.totalIncome },
        { name: 'Expenses', value: analytics?.totalExpenses },
    ];
    
    if (!analytics) return <div>Loading analytics...</div>;

    return (
        <div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
                <StatCard title="Total Students" value={analytics.totalStudents} icon={<AddUserIcon className="w-6 h-6 text-brand-600" />} />
                <StatCard title="Total Staff" value={analytics.totalStaff} icon={<StaffIcon className="w-6 h-6 text-brand-600" />} />
                <StatCard title="Total Income" value={`$${analytics.totalIncome.toLocaleString()}`} icon={<MoneyIcon className="w-6 h-6 text-brand-600" />} />
                <StatCard title="Total Expenses" value={`$${analytics.totalExpenses.toLocaleString()}`} icon={<MoneyIcon className="w-6 h-6 text-red-500" />} />
            </div>
             <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card title="Financial Overview">
                     <ResponsiveContainer width="100%" height={300}>
                        <BarChart data={incomeExpenseData}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="value" fill="#38bdf8" />
                        </BarChart>
                    </ResponsiveContainer>
                </Card>
                 <Card title="Key Metrics">
                    <ul className="space-y-3 text-gray-700">
                        <li className="flex justify-between"><span>Overall Student Attendance:</span> <span className="font-bold">{analytics.studentAttendance}%</span></li>
                        <li className="flex justify-between"><span>Average Student Score:</span> <span className="font-bold">{analytics.averageScore}/100</span></li>
                         <li className="flex justify-between"><span>Net Profit:</span> <span className="font-bold text-green-600">${(analytics.totalIncome - analytics.totalExpenses).toLocaleString()}</span></li>
                    </ul>
                </Card>
            </div>
        </div>
    );
};

const Dashboard: React.FC = () => {
  const { user } = useAuth();

  const renderDashboardContent = () => {
    switch (user?.role) {
      case UserRole.Student:
      case UserRole.Parent:
        return <StudentDashboard />;
      case UserRole.Teacher:
        return <TeacherDashboard />;
      case UserRole.Principal:
        return <PrincipalDashboard />;
      case UserRole.Admin:
        return <AdminDashboard />;
      case UserRole.Owner:
        return <OwnerDashboard />;
      default:
        return <p>No dashboard available for this role.</p>;
    }
  };

  return (
    <div>
      <h2 className="text-3xl font-bold text-gray-800 mb-6">
        Welcome back, {user?.name}!
      </h2>
      <div>
        {renderDashboardContent()}
      </div>
    </div>
  );
};

export default Dashboard;
