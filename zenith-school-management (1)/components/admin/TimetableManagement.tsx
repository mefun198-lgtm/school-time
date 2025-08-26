
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { TimetableEntry, Teacher, UserRole } from '../../types';
import { CloseIcon, EditIcon } from '../icons';

interface EditPeriodModalProps {
    classId: string;
    day: string;
    time: string;
    currentSubject: string;
    currentTeacher: string;
    teachers: Teacher[];
    onClose: () => void;
    onSave: () => void;
}

const EditPeriodModal: React.FC<EditPeriodModalProps> = ({ classId, day, time, currentSubject, currentTeacher, teachers, onClose, onSave }) => {
    const [subject, setSubject] = useState(currentSubject);
    const [teacher, setTeacher] = useState(currentTeacher);
    
    const handleSave = async () => {
        await api.updateTimetableEntry(classId, day, time, { subject, teacher });
        onSave();
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-md">
                <div className="flex justify-between items-center mb-4"><h3 className="text-xl font-bold text-gray-800">Edit Period</h3><button onClick={onClose}><CloseIcon className="w-6 h-6" /></button></div>
                <div className="space-y-4">
                    <p className="text-gray-600">Editing for <strong>{day}</strong> at <strong>{time}</strong></p>
                    <div><label>Subject</label><input type="text" value={subject} onChange={e => setSubject(e.target.value)} className="w-full mt-1 rounded-md border-gray-300" /></div>
                    <div><label>Teacher</label><select value={teacher} onChange={e => setTeacher(e.target.value)} className="w-full mt-1 rounded-md border-gray-300">{teachers.map(t => <option key={t.id} value={t.name}>{t.name}</option>)}</select></div>
                    <div className="flex justify-end space-x-2 pt-2"><button type="button" onClick={onClose} className="bg-gray-200 px-4 py-2 rounded-lg">Cancel</button><button onClick={handleSave} className="bg-brand-500 text-white px-4 py-2 rounded-lg">Save Changes</button></div>
                </div>
            </div>
        </div>
    );
};

const TimetableManagement: React.FC = () => {
    const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedClass, setSelectedClass] = useState('10A');
    const [editingPeriod, setEditingPeriod] = useState<any>(null);

    const fetchData = async () => {
        setLoading(true);
        const [ttData, tData] = await Promise.all([
            api.getTimetable(selectedClass),
            api.getUsersByRole(UserRole.Teacher)
        ]);
        setTimetable(ttData);
        setTeachers(tData as Teacher[]);
        setLoading(false);
    };

    useEffect(() => {
        fetchData();
    }, [selectedClass]);

    if (loading) return <div className="text-center p-8">Loading timetable...</div>;

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Timetable Management</h2>
            <div className="bg-white p-6 rounded-xl shadow-md">
                <div className="mb-4"><label>Select Class: </label><select value={selectedClass} onChange={e => setSelectedClass(e.target.value)} className="rounded-md border-gray-300 ml-2"><option value="10A">10-A</option><option value="9B">9-B</option></select></div>
                <div className="overflow-x-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {timetable.map((dayEntry) => (
                            <div key={dayEntry.day} className="bg-gray-50 rounded-lg p-4">
                                <h3 className="font-bold text-center text-brand-800 mb-4">{dayEntry.day}</h3>
                                <div className="space-y-3">
                                    {dayEntry.periods.map((period) => (
                                        <div key={period.time} className="bg-white p-3 rounded-md shadow-sm relative group">
                                            <p className="font-semibold">{period.subject}</p><p className="text-sm text-gray-500">{period.teacher}</p><p className="text-xs text-brand-600 mt-1">{period.time}</p>
                                            <button onClick={() => setEditingPeriod({ ...period, day: dayEntry.day })} className="absolute top-2 right-2 p-1 bg-gray-200 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"><EditIcon className="w-4 h-4" /></button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
            {editingPeriod && (
                <EditPeriodModal
                    classId={selectedClass}
                    day={editingPeriod.day}
                    time={editingPeriod.time}
                    currentSubject={editingPeriod.subject}
                    currentTeacher={editingPeriod.teacher}
                    teachers={teachers}
                    onClose={() => setEditingPeriod(null)}
                    onSave={fetchData}
                />
            )}
        </div>
    );
};

export default TimetableManagement;
