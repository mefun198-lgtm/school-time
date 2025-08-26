
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { UserRole, type LeaveApplication, type Student, type Parent } from '../types';
import { api } from '../services/mockApi';

const Leave: React.FC = () => {
    const { user } = useAuth();
    const [applications, setApplications] = useState<LeaveApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [student, setStudent] = useState<Student | null>(null);
    
    // Form state
    const [fromDate, setFromDate] = useState('');
    const [toDate, setToDate] = useState('');
    const [reason, setReason] = useState('');
    const [message, setMessage] = useState('');

    useEffect(() => {
        const getStudentInfo = async () => {
            if (!user) return;

            setLoading(true);
            let currentStudent: Student | undefined;
            if (user.role === UserRole.Student) {
                currentStudent = user as Student;
            } else if (user.role === UserRole.Parent) {
                currentStudent = await api.getStudentForParent((user as Parent).id);
            }
            
            if (currentStudent) {
                setStudent(currentStudent);
                const data = await api.getLeaveApplications(currentStudent.id);
                setApplications(data);
            }
            setLoading(false);
        };
        getStudentInfo();
    }, [user]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!student || !fromDate || !toDate || !reason) {
            setMessage('Please fill all fields.');
            return;
        }

        const newApplication = {
            studentId: student.id,
            studentName: student.name,
            class: student.class,
            fromDate,
            toDate,
            reason,
        };

        const created = await api.createLeaveApplication(newApplication);
        setApplications(prev => [...prev, created]);

        // Reset form
        setFromDate('');
        setToDate('');
        setReason('');
        setMessage('Leave application submitted successfully!');
        setTimeout(() => setMessage(''), 3000);
    };
    
    const getStatusColor = (status: LeaveApplication['status']) => {
        switch (status) {
            case 'Approved': return 'bg-green-100 text-green-800';
            case 'Rejected': return 'bg-red-100 text-red-800';
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
        }
    }

    if (loading) {
        return <div className="text-center p-8">Loading...</div>;
    }

    if(user?.role !== UserRole.Student && user?.role !== UserRole.Parent){
        return (
            <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-gray-800">Leave Management</h2>
                <p className="text-gray-600">This feature is for students and parents. Please visit "Leave Approvals" to manage requests.</p>
            </div>
        )
    }

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Apply for Leave</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="fromDate" className="block text-sm font-medium text-gray-700">From Date</label>
                            <input type="date" id="fromDate" value={fromDate} onChange={e => setFromDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
                        </div>
                        <div>
                            <label htmlFor="toDate" className="block text-sm font-medium text-gray-700">To Date</label>
                            <input type="date" id="toDate" value={toDate} onChange={e => setToDate(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-500 focus:border-brand-500"/>
                        </div>
                        <div>
                            <label htmlFor="reason" className="block text-sm font-medium text-gray-700">Reason</label>
                            <textarea id="reason" rows={4} value={reason} onChange={e => setReason(e.target.value)} className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-brand-500 focus:border-brand-500" placeholder="Please specify the reason for leave..."></textarea>
                        </div>
                        <button type="submit" className="w-full bg-brand-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-brand-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-500 shadow">Submit Application</button>
                        {message && <p className="text-center text-sm text-green-600 mt-2">{message}</p>}
                    </form>
                </div>
            </div>
            <div className="lg:col-span-2">
                 <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Leave History</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-100">
                                <tr>
                                    <th className="p-3">From</th>
                                    <th className="p-3">To</th>
                                    <th className="p-3">Reason</th>
                                    <th className="p-3">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {applications.length > 0 ? applications.map(app => (
                                    <tr key={app.id} className="border-b">
                                        <td className="p-3 text-gray-600">{app.fromDate}</td>
                                        <td className="p-3 text-gray-600">{app.toDate}</td>
                                        <td className="p-3 text-gray-600 truncate" title={app.reason}>{app.reason.substring(0, 30)}...</td>
                                        <td className="p-3">
                                            <span className={`font-semibold px-2 py-1 text-xs rounded-full ${getStatusColor(app.status)}`}>{app.status}</span>
                                        </td>
                                    </tr>
                                )) : (
                                    <tr>
                                        <td colSpan={4} className="text-center p-8 text-gray-500">No leave applications found.</td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                 </div>
            </div>
        </div>
    );
};

export default Leave;