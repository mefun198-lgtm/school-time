
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { StaffMember } from '../../types';

const StaffAttendance: React.FC = () => {
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [loading, setLoading] = useState(true);
    const [attendance, setAttendance] = useState<Record<string, 'Present' | 'Absent' | 'On Leave'>>({});
    const [message, setMessage] = useState('');

    useEffect(() => {
        setLoading(true);
        api.getStaff().then(data => {
            setStaff(data);
            const initialAttendance = data.reduce((acc, member) => ({ ...acc, [member.id]: 'Present' }), {});
            setAttendance(initialAttendance);
            setLoading(false);
        });
    }, []);
    
    const handleStatusChange = (staffId: string, status: 'Present' | 'Absent' | 'On Leave') => {
        setAttendance(prev => ({...prev, [staffId]: status}));
    };

    const handleSubmit = async () => {
        const records = Object.entries(attendance).map(([staffId, status]) => ({staffId, status}));
        const res = await api.submitStaffAttendance(records);
        setMessage(res.message);
        setTimeout(() => setMessage(''), 3000);
    };

    if (loading) {
        return <div className="text-center p-8">Loading staff data...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Take Staff Attendance</h2>
            <p className="text-gray-500 mb-6">Date: {new Date().toLocaleDateString()}</p>
             <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3">Staff Name</th>
                    <th className="p-3">Role</th>
                    <th className="p-3 text-center">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {staff.map(member => (
                    <tr key={member.id} className="border-b">
                      <td className="p-3 font-medium text-gray-800">{member.name}</td>
                      <td className="p-3 capitalize text-gray-600">{member.role}</td>
                      <td className="p-3">
                         <div className="flex justify-center space-x-2">
                            {['Present', 'Absent', 'On Leave'].map(status => (
                                <button key={status} onClick={() => handleStatusChange(member.id, status as any)} className={`px-3 py-1 text-sm rounded-full transition-colors ${attendance[member.id] === status ? 'text-white shadow-md ' + (status === 'Present' ? 'bg-green-500' : status === 'Absent' ? 'bg-red-500' : 'bg-yellow-500') : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
                                    {status}
                                </button>
                            ))}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex justify-end items-center">
                {message && <p className="text-green-600 mr-4">{message}</p>}
                <button onClick={handleSubmit} className="bg-brand-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-brand-600 transition-colors shadow">
                    Submit Attendance
                </button>
            </div>
        </div>
    );
};

export default StaffAttendance;
