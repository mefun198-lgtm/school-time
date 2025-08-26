
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { UserRole, type Mark, type Student, type Parent, type Teacher } from '../types';
import { api } from '../services/mockApi';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

const StudentParentView: React.FC<{ studentId: string }> = ({ studentId }) => {
    const [marks, setMarks] = useState<Mark[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMarks = async () => {
            if (studentId) {
                setLoading(true);
                const data = await api.getMarks(studentId);
                setMarks(data);
                setLoading(false);
            }
        };
        fetchMarks();
    }, [studentId]);

    if (loading) {
        return <div className="text-center p-8">Loading marks data...</div>;
    }

    return (
        <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Marks Report</h2>
            <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Performance Chart</h3>
                <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={marks} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="subject" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Bar dataKey="score" fill="#38bdf8" name="Score" />
                    </BarChart>
                </ResponsiveContainer>
            </div>
            <div>
                <h3 className="text-lg font-semibold text-gray-700 mb-4">Detailed Marks</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="p-3">Subject</th>
                                <th className="p-3">Score</th>
                                <th className="p-3">Max Score</th>
                                <th className="p-3">Grade</th>
                            </tr>
                        </thead>
                        <tbody>
                            {marks.map((mark) => (
                                <tr key={mark.subject} className="border-b">
                                    <td className="p-3 font-medium text-gray-800">{mark.subject}</td>
                                    <td className="p-3 text-gray-600">{mark.score}</td>
                                    <td className="p-3 text-gray-600">{mark.maxScore}</td>
                                    <td className="p-3">
                                        <span className="font-semibold px-2 py-1 text-sm rounded-full bg-brand-100 text-brand-800">{mark.grade}</span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const TeacherView: React.FC = () => {
    const { user } = useAuth();
    const teacher = user as Teacher;
    const [students, setStudents] = useState<Student[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedClass, setSelectedClass] = useState<string>('');
    const [marks, setMarks] = useState<Record<string, number | ''>>({});
    const [message, setMessage] = useState('');

     useEffect(() => {
        if (teacher.classIds && teacher.classIds.length > 0) {
            setSelectedClass(teacher.classIds[0]);
        }
    }, [user]);
    
    useEffect(() => {
        if (selectedClass) {
            setLoading(true);
            api.getStudentsByClass(selectedClass).then(data => {
                setStudents(data);
                const initialMarks = data.reduce((acc, student) => ({ ...acc, [student.id]: '' }), {});
                setMarks(initialMarks);
                setLoading(false);
            });
        }
    }, [selectedClass]);

    const handleMarkChange = (studentId: string, score: string) => {
        const newScore = score === '' ? '' : parseInt(score, 10);
        if (newScore === '' || (newScore >= 0 && newScore <= 100)) {
            setMarks(prev => ({...prev, [studentId]: newScore}));
        }
    };

    const handleSubmit = async () => {
        const records = Object.entries(marks)
            .filter(([, score]) => score !== '')
            .map(([studentId, score]) => ({studentId, score: score as number}));

        if (records.length === 0) {
            setMessage("Please enter at least one mark.");
            setTimeout(() => setMessage(''), 3000);
            return;
        }

        const res = await api.submitMarks(selectedClass, teacher.subject, records);
        setMessage(res.message);
        setTimeout(() => setMessage(''), 3000);
    };

    if (loading) {
        return <div className="text-center p-8">Loading class data...</div>;
    }

    return (
         <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Enter Marks</h2>
            <h3 className="text-xl font-semibold text-gray-700 mb-4">Class: {selectedClass} - Subject: {teacher.subject}</h3>
             <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3">Student Name</th>
                    <th className="p-3">Score (out of 100)</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(student => (
                    <tr key={student.id} className="border-b">
                      <td className="p-3 font-medium text-gray-800">{student.name}</td>
                      <td className="p-3">
                        <input
                            type="number"
                            value={marks[student.id]}
                            onChange={(e) => handleMarkChange(student.id, e.target.value)}
                            className="w-24 p-2 border rounded-md"
                            max={100}
                            min={0}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="mt-6 flex justify-end items-center">
                {message && <p className="text-green-600 mr-4">{message}</p>}
                <button onClick={handleSubmit} className="bg-brand-500 text-white px-6 py-2 rounded-lg font-semibold hover:bg-brand-600 transition-colors shadow">
                    Submit Marks
                </button>
            </div>
        </div>
    );
};

const Marks: React.FC = () => {
    const { user } = useAuth();
    const [studentId, setStudentId] = useState<string>('');
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const determineStudentId = async () => {
            if (!user) return;
            setIsLoading(true);
            if (user.role === UserRole.Student) {
                setStudentId((user as Student).id);
            } else if (user.role === UserRole.Parent) {
                const student = await api.getStudentForParent((user as Parent).id);
                if (student) {
                    setStudentId(student.id);
                }
            }
            setIsLoading(false);
        };
        determineStudentId();
    }, [user]);

    if(isLoading) {
        return <div className="text-center p-8">Loading...</div>
    }

    switch (user?.role) {
        case UserRole.Student:
        case UserRole.Parent:
            return <StudentParentView studentId={studentId} />;
        case UserRole.Teacher:
            return <TeacherView />;
        default:
            return (
                <div className="bg-white p-6 rounded-xl shadow-md">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Gradebook</h2>
                    <p className="text-gray-600">Select a class to enter or view marks.</p>
                </div>
            );
    }
};

export default Marks;
