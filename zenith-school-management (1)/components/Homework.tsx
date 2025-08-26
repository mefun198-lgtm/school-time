
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { UserRole, type Homework, type Student, type Parent, type Teacher } from '../types';
import { api } from '../services/mockApi';
import { HomeworkIcon, CloseIcon } from './icons';

const HomeworkCard: React.FC<{ hw: Homework }> = ({ hw }) => {
    const statusColors = {
        Pending: 'bg-yellow-100 text-yellow-800',
        Submitted: 'bg-blue-100 text-blue-800',
        Graded: 'bg-green-100 text-green-800',
    };
    return (
        <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200">
            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-bold text-gray-800">{hw.title}</h3>
                    <p className="text-sm text-brand-700 font-semibold">{hw.subject}</p>
                </div>
                <span className={`text-xs font-semibold px-2.5 py-1 rounded-full ${statusColors[hw.status]}`}>{hw.status}</span>
            </div>
            <p className="text-gray-600 my-3">{hw.description}</p>
            <div className="text-xs text-gray-500 flex justify-between border-t pt-3 mt-3">
                <span>Assigned: {new Date(hw.assignedDate).toLocaleDateString()}</span>
                <span className="font-semibold">Due: {new Date(hw.dueDate).toLocaleDateString()}</span>
            </div>
        </div>
    );
};

const CreateAssignmentModal: React.FC<{ classId: string; subject: string; onClose: () => void; onAssignmentCreated: (hw: Homework) => void; }> = ({ classId, subject, onClose, onAssignmentCreated }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [dueDate, setDueDate] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        const newAssignmentData = {
            title,
            description,
            dueDate,
            subject,
            assignedDate: new Date().toISOString().split('T')[0],
        };
        const created = await api.createAssignment(classId, newAssignmentData);
        onAssignmentCreated(created);
        onClose();
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-lg">
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-gray-800">Create New Assignment</h3>
                    <button onClick={onClose} className="text-gray-400 hover:text-gray-600"><CloseIcon className="w-6 h-6" /></button>
                </div>
                <form onSubmit={handleSubmit} className="space-y-4">
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Description</label>
                        <textarea rows={4} value={description} onChange={e => setDescription(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Due Date</label>
                        <input type="date" value={dueDate} onChange={e => setDueDate(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required />
                    </div>
                    <div className="flex justify-end space-x-3 pt-4">
                        <button type="button" onClick={onClose} className="bg-gray-200 text-gray-800 px-4 py-2 rounded-lg font-semibold hover:bg-gray-300">Cancel</button>
                        <button type="submit" className="bg-brand-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-brand-600">Create</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const Homework: React.FC = () => {
    const { user } = useAuth();
    const [homework, setHomework] = useState<Homework[]>([]);
    const [loading, setLoading] = useState(true);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const teacher = user as Teacher;

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;

            let classId = '';
            if (user.role === UserRole.Student) {
                classId = (user as Student).classId;
            } else if (user.role === UserRole.Parent) {
                const student = await api.getStudentForParent((user as Parent).id);
                if (student) classId = student.classId;
            } else if (user.role === UserRole.Teacher) {
                classId = teacher.classIds[0];
            }

            if (classId) {
                setLoading(true);
                const data = await api.getHomework(classId);
                setHomework(data);
                setLoading(false);
            } else {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    if (loading) {
        return <div className="text-center p-8">Loading homework...</div>;
    }

    const isTeacher = user?.role === UserRole.Teacher;

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                 <h2 className="text-3xl font-bold text-gray-800">
                    {isTeacher ? 'Manage Assignments' : 'Homework & Assignments'}
                 </h2>
                 {isTeacher && (
                     <button onClick={() => setIsModalOpen(true)} className="bg-brand-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-brand-600 transition-colors shadow flex items-center space-x-2">
                        <HomeworkIcon className="w-5 h-5" />
                        <span>Create Assignment</span>
                    </button>
                 )}
            </div>
           
            {homework.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {homework.map(hw => <HomeworkCard key={hw.id} hw={hw} />)}
                </div>
            ) : (
                <div className="text-center bg-white p-12 rounded-xl shadow-md">
                    <p className="text-gray-500">No homework or assignments to display at the moment.</p>
                </div>
            )}
            
            {isModalOpen && isTeacher && (
                <CreateAssignmentModal 
                    classId={teacher.classIds[0]} 
                    subject={teacher.subject} 
                    onClose={() => setIsModalOpen(false)}
                    onAssignmentCreated={(newHw) => setHomework(prev => [newHw, ...prev])}
                />
            )}
        </div>
    );
};

export default Homework;
