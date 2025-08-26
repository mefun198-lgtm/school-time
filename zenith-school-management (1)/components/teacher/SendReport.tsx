
import React, { useState } from 'react';
import { useAuth } from '../../App';
import { Teacher } from '../../types';
import { api } from '../../services/mockApi';
import { SendIcon } from '../icons';

const SendReport: React.FC = () => {
    const { user } = useAuth();
    const teacher = user as Teacher;
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [message, setMessage] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content) {
            setMessage('Please fill in both title and content.');
            return;
        }
        
        const reportData = {
            teacherId: teacher.id,
            teacherName: teacher.name,
            title,
            content,
            date: new Date().toISOString().split('T')[0]
        };

        const response = await api.sendTeacherReport(reportData);
        setMessage(response.message);
        setTitle('');
        setContent('');
        setTimeout(() => setMessage(''), 4000);
    };

    return (
        <div className="max-w-2xl mx-auto">
            <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Send Report or Proposal to Principal</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="title" className="block text-sm font-medium text-gray-700">Title / Subject</label>
                        <input type="text" id="title" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="e.g., Q3 Performance Summary" />
                    </div>
                    <div>
                        <label htmlFor="content" className="block text-sm font-medium text-gray-700">Content</label>
                        <textarea id="content" rows={8} value={content} onChange={e => setContent(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm" placeholder="Write your report or proposal details here..."></textarea>
                    </div>
                    <div className="flex justify-end items-center pt-2">
                        {message && <p className="text-green-600 mr-4">{message}</p>}
                        <button type="submit" className="bg-brand-500 text-white px-5 py-2.5 rounded-lg font-semibold hover:bg-brand-600 transition-colors shadow flex items-center space-x-2">
                            <SendIcon className="w-5 h-5" />
                            <span>Send to Principal</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default SendReport;
