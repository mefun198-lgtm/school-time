
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { type Notice } from '../types';
import { api } from '../services/mockApi';
import { NoticeIcon } from './icons';

const NoticeCard: React.FC<{ notice: Notice }> = ({ notice }) => (
    <div className="bg-white rounded-lg shadow-sm p-5 border border-gray-200 hover:shadow-md transition-shadow">
        <div className="flex items-center space-x-3 mb-3">
            <div className="bg-brand-100 p-2 rounded-full">
                <NoticeIcon className="w-5 h-5 text-brand-600" />
            </div>
            <div>
                <h3 className="font-bold text-gray-800">{notice.title}</h3>
                <p className="text-xs text-gray-500">{new Date(notice.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
            </div>
        </div>
        <p className="text-gray-600">{notice.content}</p>
    </div>
);

const Notices: React.FC = () => {
    const { user } = useAuth();
    const [notices, setNotices] = useState<Notice[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;
            setLoading(true);
            const data = await api.getNotices(user.role);
            setNotices(data);
            setLoading(false);
        };
        fetchData();
    }, [user]);

    if (loading) {
        return <div className="text-center p-8">Loading notices...</div>;
    }

    return (
        <div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Events & Notices</h2>
            {notices.length > 0 ? (
                <div className="space-y-4">
                    {notices.map(notice => <NoticeCard key={notice.id} notice={notice} />)}
                </div>
            ) : (
                <div className="text-center bg-white p-12 rounded-xl shadow-md">
                    <p className="text-gray-500">There are no new notices for you.</p>
                </div>
            )}
        </div>
    );
};

export default Notices;
