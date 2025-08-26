
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { UserRole, type StudentCardInfo, type Student, type Parent } from '../types';
import { api } from '../services/mockApi';
import { DownloadIcon } from './icons';

const StudentCard: React.FC = () => {
    const { user } = useAuth();
    const [cardInfo, setCardInfo] = useState<StudentCardInfo | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            if (!user) return;

            let studentId = '';
            if (user.role === UserRole.Student) {
                studentId = (user as Student).id;
            } else if (user.role === UserRole.Parent) {
                const student = await api.getStudentForParent((user as Parent).id);
                if (student) studentId = student.id;
            }

            if (studentId) {
                setLoading(true);
                const data = await api.getStudentCardInfo(studentId);
                setCardInfo(data);
                setLoading(false);
            } else {
                setLoading(false);
            }
        };
        fetchData();
    }, [user]);

    const handleDownload = () => {
        alert("Downloading student card...");
    };

    if (loading) {
        return <div className="text-center p-8">Loading student card...</div>;
    }
    
    if (!cardInfo) {
        return (
            <div className="text-center bg-white p-12 rounded-xl shadow-md">
                <p className="text-gray-500">Student card information is not available.</p>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-3xl font-bold text-gray-800">Student ID Card</h2>
                <button onClick={handleDownload} className="bg-brand-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-brand-600 transition-colors shadow flex items-center space-x-2">
                    <DownloadIcon className="w-5 h-5" />
                    <span>Download</span>
                </button>
            </div>
            <div className="max-w-md mx-auto bg-white rounded-2xl shadow-lg overflow-hidden border-4 border-brand-500">
                <div className="bg-brand-800 text-white text-center py-4">
                    <h3 className="text-2xl font-bold">ZENITH SCHOOL</h3>
                    <p className="text-sm">Excellence in Education</p>
                </div>
                <div className="p-6">
                    <div className="flex flex-col items-center">
                        <img className="w-28 h-28 rounded-full border-4 border-brand-200" src={cardInfo.avatarUrl} alt={cardInfo.name} />
                        <h4 className="mt-4 text-2xl font-bold text-gray-800">{cardInfo.name}</h4>
                        <p className="text-brand-600 font-semibold">Student ID: {cardInfo.studentId}</p>
                    </div>
                    <div className="mt-6 border-t pt-4">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-sm text-gray-700">
                            <strong className="font-semibold">Class:</strong>
                            <span>{cardInfo.class}</span>
                            <strong className="font-semibold">Date of Birth:</strong>
                            <span>{cardInfo.dob}</span>
                             <strong className="font-semibold">Blood Group:</strong>
                            <span>{cardInfo.bloodGroup}</span>
                            <strong className="font-semibold">Parent's Name:</strong>
                            <span>{cardInfo.parentName}</span>
                            <strong className="font-semibold">Contact:</strong>
                            <span>{cardInfo.phone}</span>
                             <strong className="font-semibold">Address:</strong>
                            <span className="col-span-2">{cardInfo.address}</span>
                        </div>
                    </div>
                </div>
                 <div className="bg-brand-500 h-3"></div>
            </div>
        </div>
    );
};

export default StudentCard;
