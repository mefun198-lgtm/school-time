
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { TeacherStatus, Duty, Teacher } from '../../types';

const StaffMonitor: React.FC = () => {
    const [statuses, setStatuses] = useState<TeacherStatus[]>([]);
    const [duties, setDuties] = useState<Duty[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(true);

    // Form state for assigning duties
    const [selectedTeacher, setSelectedTeacher] = useState('');
    const [dutyDescription, setDutyDescription] = useState('');
    const [dutyDate, setDutyDate] = useState('');

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [statusData, dutyData, teacherData] = await Promise.all([
                api.getTeacherStatuses(),
                api.getDuties(),
                api.getAllTeachers()
            ]);
            setStatuses(statusData);
            setDuties(dutyData);
            setTeachers(teacherData);
            if (teacherData.length > 0) {
                setSelectedTeacher(teacherData[0].id);
            }
            setLoading(false);
        };
        fetchData();
    }, []);
    
    const handleAssignDuty = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedTeacher || !dutyDescription || !dutyDate) return;
        
        const teacher = teachers.find(t => t.id === selectedTeacher);
        if (!teacher) return;
        
        const newDuty = {
            teacherId: selectedTeacher,
            teacherName: teacher.name,
            description: dutyDescription,
            date: dutyDate,
        };
        const created = await api.assignDuty(newDuty);
        setDuties(prev => [...prev, created]);
        setDutyDescription('');
        setDutyDate('');
    };
    
    const getStatusColor = (status: TeacherStatus['status']) => {
        switch (status) {
            case 'In Lecture': return 'bg-blue-100 text-blue-800';
            case 'Free': return 'bg-green-100 text-green-800';
            case 'On Leave': return 'bg-gray-100 text-gray-800';
        }
    };

    if (loading) {
        return <div className="text-center p-8">Loading staff data...</div>;
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Staff Monitor</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">Current Teacher Status</h3>
                    <div className="space-y-3 max-h-96 overflow-y-auto">
                        {statuses.map(s => (
                            <div key={s.teacherId} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                                <div>
                                    <p className="font-medium text-gray-800">{s.teacherName}</p>
                                    <p className="text-sm text-gray-500">{s.location}</p>
                                </div>
                                <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getStatusColor(s.status)}`}>{s.status}</span>
                            </div>
                        ))}
                    </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h3 className="text-xl font-semibold text-gray-700 mb-4">Assign Duty</h3>
                    <form onSubmit={handleAssignDuty} className="space-y-4">
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Teacher</label>
                            <select value={selectedTeacher} onChange={e => setSelectedTeacher(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm">
                                {teachers.map(t => <option key={t.id} value={t.id}>{t.name}</option>)}
                            </select>
                        </div>
                         <div>
                            <label className="block text-sm font-medium text-gray-700">Duty Description</label>
                            <input type="text" value={dutyDescription} onChange={e => setDutyDescription(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="e.g., Hall Monitor" />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Date</label>
                            <input type="date" value={dutyDate} onChange={e => setDutyDate(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" />
                        </div>
                        <button type="submit" className="w-full bg-brand-500 text-white py-2 px-4 rounded-md font-semibold hover:bg-brand-600 shadow">Assign</button>
                    </form>
                     <div className="mt-6">
                        <h4 className="text-lg font-semibold text-gray-700 mb-2">Upcoming Duties</h4>
                        <ul className="space-y-2 text-sm text-gray-600">
                           {duties.map(d => <li key={d.id}>{d.date}: {d.teacherName} - {d.description}</li>)}
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StaffMonitor;
