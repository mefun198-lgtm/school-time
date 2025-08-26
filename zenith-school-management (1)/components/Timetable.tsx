
import React, { useState, useEffect } from 'react';
import { useAuth } from '../App';
import { UserRole, type TimetableEntry, Student, Parent } from '../types';
import { api } from '../services/mockApi';

const Timetable: React.FC = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      
      let classId = '';
      if (user.role === UserRole.Student) {
        classId = (user as Student).classId;
      } else if (user.role === UserRole.Parent) {
        const student = await api.getStudentForParent((user as Parent).id);
        if (student) classId = student.classId;
      }

      if (classId) {
        setLoading(true);
        const data = await api.getTimetable(classId);
        setTimetable(data);
        setLoading(false);
      } else {
        // For other roles, keep loading false
        setLoading(false);
      }
    };
    fetchData();
  }, [user]);
  
  if (loading) {
    return <div className="text-center p-8">Loading timetable...</div>;
  }
  
  if (user?.role !== UserRole.Student && user?.role !== UserRole.Parent) {
      return (
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Timetable Management</h2>
            <p className="text-gray-600">Select a class to create or modify the timetable.</p>
          </div>
      );
  }

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Weekly Timetable</h2>
      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {timetable.map((dayEntry) => (
            <div key={dayEntry.day} className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-bold text-center text-brand-800 mb-4">{dayEntry.day}</h3>
              <div className="space-y-3">
                {dayEntry.periods.map((period, index) => (
                  <div key={`${period.time}-${index}`} className="bg-white p-3 rounded-md shadow-sm">
                    <p className="font-semibold text-gray-700">{period.subject}</p>
                    <p className="text-sm text-gray-500">{period.teacher}</p>
                    <p className="text-xs text-brand-600 mt-1">{period.time}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Timetable;
