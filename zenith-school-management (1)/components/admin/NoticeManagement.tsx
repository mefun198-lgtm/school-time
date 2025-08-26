
import React, { useState } from 'react';
import { api } from '../../services/mockApi';
import { UserRole, Notice } from '../../types';

const NoticeManagement: React.FC = () => {
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');
    const [date, setDate] = useState('');
    const [type, setType] = useState<'Notice' | 'Event'>('Notice');
    const [roles, setRoles] = useState<UserRole[]>([]);
    const [message, setMessage] = useState('');

    const handleRoleChange = (role: UserRole) => {
        setRoles(prev => 
            prev.includes(role) ? prev.filter(r => r !== role) : [...prev, role]
        );
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content || !date || roles.length === 0) {
            setMessage('Please fill all fields and select at least one target audience.');
            return;
        }

        const newNotice: Omit<Notice, 'id'> = { title, content, date, type, forRoles: roles };
        await api.createNotice(newNotice);

        // Reset form
        setTitle('');
        setContent('');
        setDate('');
        setRoles([]);
        setMessage(`${type} created successfully!`);
        setTimeout(() => setMessage(''), 3000);
    };

    const allRoles = Object.values(UserRole);

    return (
        <div className="max-w-2xl mx-auto">
             <div className="bg-white p-6 rounded-xl shadow-md">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Create Notice or Event</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Title</label>
                        <input type="text" value={title} onChange={e => setTitle(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required />
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Type</label>
                        <select value={type} onChange={e => setType(e.target.value as any)} className="mt-1 w-full rounded-md border-gray-300">
                            <option>Notice</option>
                            <option>Event</option>
                        </select>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-700">Date</label>
                        <input type="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Content</label>
                        <textarea rows={5} value={content} onChange={e => setContent(e.target.value)} className="mt-1 w-full rounded-md border-gray-300" required />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700">Visible to:</label>
                        <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2">
                            {allRoles.map(role => (
                                <label key={role} className="flex items-center space-x-2">
                                    <input type="checkbox" checked={roles.includes(role)} onChange={() => handleRoleChange(role)} className="rounded text-brand-600"/>
                                    <span className="capitalize text-sm">{role}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                    <button type="submit" className="w-full bg-brand-500 text-white py-2 rounded-md font-semibold hover:bg-brand-600 shadow">Publish</button>
                    {message && <p className="text-center text-sm text-green-600 mt-2">{message}</p>}
                </form>
             </div>
        </div>
    );
};

export default NoticeManagement;
