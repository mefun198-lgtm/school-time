
import React, { useState, useEffect } from 'react';
import { api } from '../../services/mockApi';
import { ClassReport, Student, Mark, TeacherPerformance, UserRole } from '../../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from 'recharts';

const StudentReportCard: React.FC<{ student: Student, marks: Mark[] }> = ({ student, marks }) => (
    <div className="mt-4 border-t pt-4">
        <h4 className="text-lg font-semibold text-gray-800">{student.name} - Class {student.class}</h4>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
            <ResponsiveContainer width="100%" height={300}>
                <BarChart data={marks}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="subject" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="score" fill="#38bdf8" />
                </BarChart>
            </ResponsiveContainer>
             <table className="w-full text-left">
                <thead className="bg-gray-100"><tr><th className="p-2">Subject</th><th className="p-2">Score</th><th className="p-2">Grade</th></tr></thead>
                <tbody>
                    {marks.map(m => <tr key={m.subject} className="border-b"><td className="p-2">{m.subject}</td><td className="p-2">{m.score}</td><td className="p-2 font-semibold">{m.grade}</td></tr>)}
                </tbody>
            </table>
        </div>
    </div>
);

const Reports: React.FC = () => {
    const [tab, setTab] = useState<'class' | 'student' | 'teacher'>('class');
    const [classReports, setClassReports] = useState<ClassReport[]>([]);
    const [teacherReports, setTeacherReports] = useState<TeacherPerformance[]>([]);
    const [loading, setLoading] = useState(true);
    
    // Student search state
    const [searchTerm, setSearchTerm] = useState('');
    const [allStudents, setAllStudents] = useState<Student[]>([]);
    const [searchedStudent, setSearchedStudent] = useState<Student | null>(null);
    const [studentMarks, setStudentMarks] = useState<Mark[]>([]);
    const [searchLoading, setSearchLoading] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            setLoading(true);
            const [cReports, tReports, sData] = await Promise.all([
                api.getClassReports(),
                api.getTeacherPerformanceReports(),
                api.getUsersByRole(UserRole.Student)
            ]);
            setClassReports(cReports);
            setTeacherReports(tReports);
            setAllStudents(sData as Student[]);
            setLoading(false);
        };
        fetchData();
    }, []);

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        const foundStudent = allStudents.find(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()));
        if (foundStudent) {
            setSearchLoading(true);
            const marks = await api.getMarks(foundStudent.id);
            setSearchedStudent(foundStudent);
            setStudentMarks(marks);
            setSearchLoading(false);
        } else {
            setSearchedStudent(null);
            setStudentMarks([]);
            alert("Student not found");
        }
    };
    
    if (loading) {
        return <div className="text-center p-8">Loading reports...</div>;
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Performance Reports</h2>
            <div className="bg-white p-6 rounded-xl shadow-md">
                 <div className="border-b border-gray-200">
                    <nav className="-mb-px flex space-x-8" aria-label="Tabs">
                        <button onClick={() => setTab('class')} className={`${tab === 'class' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Class Overview</button>
                        <button onClick={() => setTab('student')} className={`${tab === 'student' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Student Drilldown</button>
                        <button onClick={() => setTab('teacher')} className={`${tab === 'teacher' ? 'border-brand-500 text-brand-600' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>Teacher Performance</button>
                    </nav>
                </div>

                <div className="mt-6">
                    {tab === 'class' && (
                         <div>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">Class Performance Comparison</h3>
                            <ResponsiveContainer width="100%" height={300}><BarChart data={classReports}><CartesianGrid strokeDasharray="3 3" /><XAxis dataKey="className" /><YAxis /><Tooltip /><Legend /><Bar dataKey="averageScore" fill="#38bdf8" name="Avg Score" /><Bar dataKey="attendanceRate" fill="#818cf8" name="Attendance (%)" /></BarChart></ResponsiveContainer>
                         </div>
                    )}
                    {tab === 'student' && (
                        <div>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">Search Student Report</h3>
                            <form onSubmit={handleSearch} className="flex space-x-2"><input type="text" value={searchTerm} onChange={e=>setSearchTerm(e.target.value)} placeholder="Enter student name..." className="flex-grow rounded-md border-gray-300" /><button type="submit" className="bg-brand-500 text-white px-4 py-2 rounded-md font-semibold">Search</button></form>
                            {searchLoading && <p className="mt-4">Loading student data...</p>}
                            {searchedStudent && <StudentReportCard student={searchedStudent} marks={studentMarks} />}
                        </div>
                    )}
                    {tab === 'teacher' && (
                        <div>
                            <h3 className="text-xl font-semibold text-gray-700 mb-4">Teacher Performance Overview</h3>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                    <thead className="bg-gray-100"><tr><th className="p-3">Teacher</th><th className="p-3">Subject</th><th className="p-3">Avg. Student Score</th><th className="p-3">Pass Rate</th></tr></thead>
                                    <tbody>
                                        {teacherReports.map(t => (<tr key={t.teacherId} className="border-b"><td className="p-3 font-medium">{t.teacherName}</td><td className="p-3">{t.subject}</td><td className="p-3">{t.averageStudentScore.toFixed(1)}</td><td className="p-3 font-semibold text-green-600">{t.passRate}%</td></tr>))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Reports;
