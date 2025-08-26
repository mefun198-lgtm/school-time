
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { Student, Teacher, UserRole } from '../../types';

const UserManagement: React.FC = () => {
    const [tab, setTab] = useState<'students' | 'teachers'>('students');
    const [students, setStudents] = useState<Student[]>([]);
    const [teachers, setTeachers] = useState<Teacher[]>([]);
    const [loading, setLoading] = useState(true);

    // Form state for new user
    const [name, setName] = useState('');
    const [classId, setClassId] = useState(''); // For student
    const [parentId, setParentId] = useState(''); // For student
    const [subject, setSubject] = useState(''); // For teacher

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [studentData, teacherData] = await Promise.all([
                api.getAllStudents(),
                api.getAllTeachers()
            ]);
            setStudents(studentData);
            setTeachers(teacherData);
            setLoading(false);
        };
        fetchData();
    }, []);

    const resetForm = () => {
        setName('');
        setClassId('');
        setParentId('');
        setSubject('');
    };

    const handleAddUser = async (e: React.FormEvent) => {
        e.preventDefault();
        if (tab === 'students') {
            const newStudent = await api.addStudent({ name, classId, class: `${classId.slice(0,-1)}-${classId.slice(-1)}`, parentId });
            setStudents(prev => [...prev, newStudent]);
        } else {
            const newTeacher = await api.addTeacher({ name, subject, classIds: ['10A'] /* Simplified */ });
            setTeachers(prev => [...prev, newTeacher]);
        }
        resetForm();
    };

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">User Management</h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <div className="border-b border-gray-200">
                            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                                <button onClick={() => setTab('students')} className={`${tab === 'students' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                                    Students ({students.length})
                                </button>
                                <button onClick={() => setTab('teachers')} className={`${tab === 'teachers' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                                    Teachers ({teachers.length})
                                </button>
                            </nav>
                        </div>
                        
                        <div className="mt-6 max-h-96 overflow-y-auto">
                            {tab === 'students' ? (
                                <ul>{students.map(s => <li key={s.id} className="p-2 hover:bg-gray-50 rounded-md">{s.name} - Class {s.class}</li>)}</ul>
                            ) : (
                                <ul>{teachers.map(t => <li key={t.id} className="p-2 hover:bg-gray-50 rounded-md">{t.name} - {t.subject}</li>)}</ul>
                            )}
                        </div>
                    </div>
                </div>
                <div className="lg:col-span-1">
                    <div className="bg-white p-6 rounded-xl shadow-md">
                        <h3 className="text-xl font-semibold text-gray-700 mb-4">Add New {tab === 'students' ? 'Student' : 'Teacher'}</h3>
                        <form onSubmit={handleAddUser} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium">Full Name</label>
                                <input type="text" value={name} onChange={e => setName(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required/>
                            </div>
                            {tab === 'students' && <>
                                <div>
                                    <label className="block text-sm font-medium">Class ID (e.g., 10A)</label>
                                    <input type="text" value={classId} onChange={e => setClassId(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required/>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium">Parent ID (e.g., par-04)</label>
                                    <input type="text" value={parentId} onChange={e => setParentId(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required/>
                                </div>
                            </>}
                            {tab === 'teachers' && <>
                                <div>
                                    <label className="block text-sm font-medium">Subject</label>
                                    <input type="text" value={subject} onChange={e => setSubject(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required/>
                                </div>
                            </>}
                            <button type="submit" className="w-full bg-brand-500 text-white py-2 rounded-md font-semibold hover:bg-brand-600 shadow">Add User</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserManagement;
