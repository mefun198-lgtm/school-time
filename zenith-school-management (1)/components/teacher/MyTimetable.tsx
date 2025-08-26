
import React, { useState, useEffect } from 'react';
import { useAuth } from '../../App';
import { type TimetableEntry, Teacher } from '../../types';
import { api } from '../../services/mockApi';

const MyTimetable: React.FC = () => {
  const { user } = useAuth();
  const [timetable, setTimetable] = useState<TimetableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      if (!user) return;
      setLoading(true);
      const data = await api.getTeacherTimetable((user as Teacher).id);
      setTimetable(data);
      setLoading(false);
    };
    fetchData();
  }, [user]);
  
  if (loading) {
    return <div className="text-center p-8">Loading your timetable...</div>;
  }
  
  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">My Weekly Timetable</h2>
      <div className="overflow-x-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {timetable.length > 0 ? timetable.map((dayEntry) => (
            <div key={dayEntry.day} className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-bold text-center text-brand-800 mb-4">{dayEntry.day}</h3>
              <div className="space-y-3">
                {dayEntry.periods.map((period, index) => (
                  <div key={`${period.time}-${index}`} className="bg-white p-3 rounded-md shadow-sm">
                    <p className="font-semibold text-gray-700">{period.subject}</p>
                    <p className="text-sm text-gray-500">{/* Teacher name can be replaced with Class Name here */}</p>
                    <p className="text-xs text-brand-600 mt-1">{period.time}</p>
                  </div>
                ))}
              </div>
            </div>
          )) : <p>Your timetable is not set yet.</p>}
        </div>
      </div>
    </div>
  );
};

export default MyTimetable;
