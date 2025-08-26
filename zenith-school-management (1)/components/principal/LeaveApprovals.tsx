
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { LeaveApplication } from '../../types';
import { ApproveIcon, RejectIcon } from '../icons';

const LeaveApprovals: React.FC = () => {
    const [applications, setApplications] = useState<LeaveApplication[]>([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState<'Pending' | 'All'>('Pending');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const data = await api.getAllLeaveApplications();
            setApplications(data.sort((a, b) => new Date(b.fromDate).getTime() - new Date(a.fromDate).getTime()));
            setLoading(false);
        };
        fetchData();
    }, []);
    
    const handleUpdateStatus = async (id: string, status: 'Approved' | 'Rejected') => {
        const updatedApp = await api.updateLeaveApplicationStatus(id, status);
        if (updatedApp) {
            setApplications(apps => apps.map(app => app.id === id ? updatedApp : app));
        }
    };

    const filteredApplications = applications.filter(app => filter === 'All' || app.status === filter);

    const getStatusColor = (status: LeaveApplication['status']) => {
        switch (status) {
            case 'Approved': return 'bg-green-100 text-green-800';
            case 'Rejected': return 'bg-red-100 text-red-800';
            case 'Pending': return 'bg-yellow-100 text-yellow-800';
        }
    }

    if (loading) {
        return <div className="text-center p-8">Loading leave applications...</div>;
    }
    
    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <div className="flex justify-between items-center mb-6">
                 <h2 className="text-3xl font-bold text-gray-800">Leave Application Approvals</h2>
                 <div>
                    <span className="mr-2 text-sm font-medium text-gray-700">Filter:</span>
                     <select onChange={(e) => setFilter(e.target.value as any)} value={filter} className="rounded-md border-gray-300">
                         <option value="Pending">Pending</option>
                         <option value="All">All</option>
                     </select>
                 </div>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="p-3">Student</th>
                            <th className="p-3">Class</th>
                            <th className="p-3">Dates</th>
                            <th className="p-3">Reason</th>
                            <th className="p-3 text-center">Status</th>
                            <th className="p-3 text-center">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredApplications.length > 0 ? filteredApplications.map(app => (
                            <tr key={app.id} className="border-b hover:bg-gray-50">
                                <td className="p-3 font-medium text-gray-800">{app.studentName}</td>
                                <td className="p-3 text-gray-600">{app.class}</td>
                                <td className="p-3 text-gray-600">{app.fromDate} to {app.toDate}</td>
                                <td className="p-3 text-gray-600 max-w-xs truncate" title={app.reason}>{app.reason}</td>
                                <td className="p-3 text-center">
                                    <span className={`font-semibold px-2 py-1 text-xs rounded-full ${getStatusColor(app.status)}`}>{app.status}</span>
                                </td>
                                <td className="p-3">
                                    {app.status === 'Pending' && (
                                        <div className="flex justify-center space-x-2">
                                            <button onClick={() => handleUpdateStatus(app.id, 'Approved')} className="p-2 text-green-600 hover:bg-green-100 rounded-full" title="Approve">
                                                <ApproveIcon className="w-5 h-5" />
                                            </button>
                                            <button onClick={() => handleUpdateStatus(app.id, 'Rejected')} className="p-2 text-red-600 hover:bg-red-100 rounded-full" title="Reject">
                                                <RejectIcon className="w-5 h-5" />
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        )) : (
                            <tr>
                                <td colSpan={6} className="text-center p-8 text-gray-500">No {filter.toLowerCase()} applications found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default LeaveApprovals;
