
import React, { useState, createContext, useContext } from 'react';
import { HashRouter, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { UserRole, type User } from './types';
import RoleSelector from './components/RoleSelector';
import DashboardLayout from './components/DashboardLayout';
import Dashboard from './components/Dashboard';
import Attendance from './components/Attendance';
import Marks from './components/Marks';
import Timetable from './components/Timetable';
import Homework from './components/Homework';
import Notices from './components/Notices';
import StudentCard from './components/StudentCard';
import Leave from './components/Leave';

// --- Teacher Components ---
import MyTimetable from './components/teacher/MyTimetable';
import SendReport from './components/teacher/SendReport';

// --- Principal Components ---
import LeaveApprovals from './components/principal/LeaveApprovals';
import Reports from './components/principal/Reports';
import StaffMonitor from './components/principal/StaffMonitor';
import AttendanceReports from './components/principal/AttendanceReports';


// --- Admin Components ---
import UserManagement from './components/admin/UserManagement';
import Financials from './components/admin/Financials';
import NoticeManagement from './components/admin/NoticeManagement';
import StaffAttendance from './components/admin/StaffAttendance';
import TimetableManagement from './components/admin/TimetableManagement';


interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | null>(null);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};

const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  const login = (newUser: User) => {
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};


const ProtectedRoute: React.FC = () => {
    const { user } = useAuth();
    if (!user) {
        return <Navigate to="/" replace />;
    }
    return <Outlet />;
};


const App: React.FC = () => {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
};

const MainApp: React.FC = () => {
  const { user } = useAuth();

  return (
      <HashRouter>
        <Routes>
          <Route path="/" element={!user ? <RoleSelector /> : <Navigate to={`/${user.role}/dashboard`} />} />
          <Route element={<ProtectedRoute />}>
              <Route path="/:role" element={<DashboardLayout />}>
                  {/* Common Routes */}
                  <Route path="dashboard" element={<Dashboard />} />
                  <Route path="notices" element={<Notices />} />

                  {/* Student & Parent Routes */}
                  <Route path="attendance" element={<Attendance />} />
                  <Route path="marks" element={<Marks />} />
                  <Route path="timetable" element={<Timetable />} />
                  <Route path="homework" element={<Homework />} />
                  <Route path="student-card" element={<StudentCard />} />
                  <Route path="leave" element={<Leave />} />

                  {/* Teacher Routes */}
                  <Route path="my-timetable" element={<MyTimetable />} />
                  <Route path="send-report" element={<SendReport />} />


                  {/* Principal Routes */}
                  <Route path="leave-approvals" element={<LeaveApprovals />} />
                  <Route path="reports" element={<Reports />} />
                  <Route path="staff-monitor" element={<StaffMonitor />} />
                  <Route path="events" element={<NoticeManagement />} />
                  <Route path="attendance-reports" element={<AttendanceReports />} />


                   {/* Admin Routes */}
                  <Route path="user-management" element={<UserManagement />} />
                  <Route path="financials" element={<Financials />} />
                  <Route path="notice-management" element={<NoticeManagement />} />
                  <Route path="staff-attendance" element={<StaffAttendance />} />
                  <Route path="timetable-management" element={<TimetableManagement />} />

                   {/* Owner Routes (can access key admin/principal pages) */}
                   {/* dashboard, reports, financials already defined */}
              </Route>
          </Route>
           <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </HashRouter>
  );
};


export default App;
