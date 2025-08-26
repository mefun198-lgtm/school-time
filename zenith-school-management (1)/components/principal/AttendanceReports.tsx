
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { Student, StaffMember, AttendanceRecord, StaffAttendanceRecord, UserRole } from '../../types';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const AttendanceReports: React.FC = () => {
    const [tab, setTab] = useState<'class' | 'student' | 'staff'>('class');
    const [loading, setLoading] = useState(true);

    // Data states
    const [students, setStudents] = useState<Student[]>([]);
    const [staff, setStaff] = useState<StaffMember[]>([]);
    const [staffAttendance, setStaffAttendance] = useState<StaffAttendanceRecord[]>([]);

    // Student search state
    const [searchTerm, setSearchTerm] = useState('');
    const [searchedStudent, setSearchedStudent] = useState<Student | null>(null);
    const [studentAttendance, setStudentAttendance] = useState<AttendanceRecord[]>([]);
    
    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [studentData, staffData, staffAttData] = await Promise.all([
                api.getAllStudents(),
                api.getStaff(),
                api.getStaffAttendance()
            ]);
            setStudents(studentData);
            setStaff(staffData);
            setStaffAttendance(staffAttData);
            setLoading(false);
        };
        fetchData();
    }, []);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        const found = students.find(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
        if (found) {
            const attData = await api.getAttendance(found.id);
            setSearchedStudent(found);
            setStudentAttendance(attData);
        } else {
            alert('Student not found');
        }
    };
    
    const COLORS = { Present: '#10b981', Absent: '#ef4444', Late: '#f59e0b', 'On Leave': '#6b7280' };

    if (loading) return <div className="text-center p-8">Loading attendance data...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Attendance Reports</h2>
            <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button onClick={() => setTab('class')} className={`${tab === 'class' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500'} py-4 px-1 border-b-2 font-medium text-sm`}>By Class</button>
                        <button onClick={() => setTab('student')} className={`${tab === 'student' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500'} py-4 px-1 border-b-2 font-medium text-sm`}>By Student</button>
                        <button onClick={() => setTab('staff')} className={`${tab === 'staff' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500'} py-4 px-1 border-b-2 font-medium text-sm`}>By Staff</button>
                    </nav>
                </div>

                <div className="mt-6">
                    {tab === 'class' && <p>Class-wide attendance reports coming soon.</p>}
                    {tab === 'student' && (
                        <div>
                            <form onSubmit={handleSearch} className="flex space-x-2 mb-4">
                                <input type="text" value={searchTerm} onChange={e => setSearchTerm(e.target.value)} placeholder="Search student..." className="flex-grow rounded-md border-gray-300" />
                                <button type="submit" className="bg-brand-500 text-white px-4 py-2 rounded-md font-semibold">Search</button>
                            </form>
                            {searchedStudent && (
                                <ul className="space-y-2">
                                {studentAttendance.map(record => (
                                    <li key={record.date} className="flex justify-between p-2 bg-gray-50 rounded">
                                        <span>{record.date}</span>
                                        <span style={{ color: COLORS[record.status as keyof typeof COLORS] }}>{record.status}</span>
                                    </li>
                                ))}
                                </ul>
                            )}
                        </div>
                    )}
                    {tab === 'staff' && (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-gray-100"><tr><th className="p-3">Staff Member</th><th className="p-3">Date</th><th className="p-3">Status</th></tr></thead>
                                <tbody>
                                {staffAttendance.map(record => {
                                    const member = staff.find(s => s.id === record.staffId);
                                    return (
                                        <tr key={`${record.staffId}-${record.date}`} className="border-b">
                                            <td className="p-3">{member?.name || 'Unknown'}</td>
                                            <td className="p-3">{record.date}</td>
                                            <td className="p-3 font-semibold" style={{ color: COLORS[record.status as keyof typeof COLORS] }}>{record.status}</td>
                                        </tr>
                                    )
                                })}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AttendanceReports;
