
import React, { useState } from 'react';
import { NavLink, Outlet, useParams } from 'react-router-dom';
import { useAuth } from '../App';
import { UserRole } from '../types';
import { 
    AttendanceIcon, HomeIcon, LogoutIcon, MarksIcon, TimetableIcon, MenuIcon, 
    CloseIcon, HomeworkIcon, NoticeIcon, IdCardIcon, LeaveIcon, ReportsIcon, 
    ApproveIcon, StaffIcon, AddUserIcon, MoneyIcon, AnalyticsIcon, CreateEventIcon,
    SendIcon
} from './icons';

interface NavItem {
  to: string;
  text: string;
  icon: React.ReactNode;
}

const studentLinks: NavItem[] = [
  { to: 'dashboard', text: 'Dashboard', icon: <HomeIcon className="w-6 h-6" /> },
  { to: 'attendance', text: 'Attendance', icon: <AttendanceIcon className="w-6 h-6" /> },
  { to: 'marks', text: 'Marks', icon: <MarksIcon className="w-6 h-6" /> },
  { to: 'timetable', text: 'Timetable', icon: <TimetableIcon className="w-6 h-6" /> },
  { to: 'homework', text: 'Homework', icon: <HomeworkIcon className="w-6 h-6" /> },
  { to: 'notices', text: 'Notices', icon: <NoticeIcon className="w-6 h-6" /> },
  { to: 'student-card', text: 'Student Card', icon: <IdCardIcon className="w-6 h-6" /> },
  { to: 'leave', text: 'Apply for Leave', icon: <LeaveIcon className="w-6 h-6" /> },
];

const teacherLinks: NavItem[] = [
    { to: 'dashboard', text: 'Dashboard', icon: <HomeIcon className="w-6 h-6" /> },
    { to: 'my-timetable', text: 'My Timetable', icon: <TimetableIcon className="w-6 h-6" /> },
    { to: 'attendance', text: 'Take Attendance', icon: <AttendanceIcon className="w-6 h-6" /> },
    { to: 'marks', text: 'Enter Marks', icon: <MarksIcon className="w-6 h-6" /> },
    { to: 'homework', text: 'Assignments', icon: <HomeworkIcon className="w-6 h-6" /> },
    { to: 'notices', text: 'Notices', icon: <NoticeIcon className="w-6 h-6" /> },
    { to: 'send-report', text: 'Send Report', icon: <SendIcon className="w-6 h-6" /> },
];

const principalLinks: NavItem[] = [
    { to: 'dashboard', text: 'Dashboard', icon: <HomeIcon className="w-6 h-6" /> },
    { to: 'reports', text: 'Performance Reports', icon: <ReportsIcon className="w-6 h-6" /> },
    { to: 'attendance-reports', text: 'Attendance Reports', icon: <AttendanceIcon className="w-6 h-6" /> },
    { to: 'leave-approvals', text: 'Leave Approvals', icon: <ApproveIcon className="w-6 h-6" /> },
    { to: 'staff-monitor', text: 'Staff Monitor', icon: <StaffIcon className="w-6 h-6" /> },
    { to: 'events', text: 'Create Event/Notice', icon: <CreateEventIcon className="w-6 h-6" /> },
];

const adminLinks: NavItem[] = [
    { to: 'dashboard', text: 'Dashboard', icon: <HomeIcon className="w-6 h-6" /> },
    { to: 'user-management', text: 'Manage Users', icon: <AddUserIcon className="w-6 h-6" /> },
    { to: 'financials', text: 'Financials', icon: <MoneyIcon className="w-6 h-6" /> },
    { to: 'staff-attendance', text: 'Staff Attendance', icon: <AttendanceIcon className="w-6 h-6" /> },
    { to: 'timetable-management', text: 'Set Timetable', icon: <TimetableIcon className="w-6 h-6" /> },
    { to: 'notice-management', text: 'Send Notices', icon: <NoticeIcon className="w-6 h-6" /> },
];

const ownerLinks: NavItem[] = [
    { to: 'dashboard', text: 'School Analytics', icon: <AnalyticsIcon className="w-6 h-6" /> },
    { to: 'reports', text: 'Performance Reports', icon: <ReportsIcon className="w-6 h-6" /> },
    { to: 'financials', text: 'Financial Management', icon: <MoneyIcon className="w-6 h-6" /> },
    { to: 'user-management', text: 'User Management', icon: <AddUserIcon className="w-6 h-6" /> },
    { to: 'staff-monitor', text: 'Staff Monitor', icon: <StaffIcon className="w-6 h-6" /> },
];

const navLinks: Record<string, NavItem[]> = {
  [UserRole.Student]: studentLinks,
  [UserRole.Parent]: studentLinks,
  [UserRole.Teacher]: teacherLinks,
  [UserRole.Principal]: principalLinks,
  [UserRole.Admin]: adminLinks,
  [UserRole.Owner]: ownerLinks,
};

const Sidebar: React.FC<{ role: UserRole, isSidebarOpen: boolean, setSidebarOpen: (isOpen: boolean) => void }> = ({ role, isSidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const currentLinks = navLinks[role] || [];
  
  const baseLinkClasses = "flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors duration-200";
  const inactiveLinkClasses = "text-gray-500 hover:bg-brand-100 hover:text-brand-800";
  const activeLinkClasses = "bg-brand-500 text-white shadow-md";

  return (
    <>
      <aside className={`fixed z-20 inset-y-0 left-0 bg-white w-64 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} shadow-lg`}>
        <div className="flex items-center justify-between p-4 border-b">
          <h1 className="text-2xl font-bold text-brand-800">Zenith</h1>
           <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-gray-500 hover:text-gray-800">
              <CloseIcon className="w-6 h-6"/>
           </button>
        </div>
        <div className="p-4">
          {user && (
            <div className="flex items-center space-x-4 mb-6">
              <img src={user.avatarUrl} alt={user.name} className="w-12 h-12 rounded-full" />
              <div>
                <p className="font-semibold text-gray-800">{user.name}</p>
                <p className="text-sm text-gray-500 capitalize">{user.role}</p>
              </div>
            </div>
          )}
        </div>
        <nav className="flex-grow px-4 pb-24 overflow-y-auto">
          <ul>
            {currentLinks.map((link) => (
              <li key={link.to} className="mb-2">
                <NavLink
                  to={`/${role}/${link.to}`}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) => `${baseLinkClasses} ${isActive ? activeLinkClasses : inactiveLinkClasses}`}
                >
                  {link.icon}
                  <span>{link.text}</span>
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="absolute bottom-0 w-full p-4 border-t bg-white">
            <button onClick={logout} className={`${baseLinkClasses} w-full text-red-500 hover:bg-red-100`}>
                <LogoutIcon className="w-6 h-6" />
                <span>Logout</span>
            </button>
        </div>
      </aside>
      {isSidebarOpen && <div onClick={() => setSidebarOpen(false)} className="fixed inset-0 bg-black opacity-50 z-10 lg:hidden"></div>}
    </>
  );
};

const Header: React.FC<{ onMenuClick: () => void }> = ({ onMenuClick }) => {
    return (
        <header className="bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-10 lg:hidden">
            <div className="px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <button onClick={onMenuClick} className="text-gray-500 hover:text-gray-800">
                        <MenuIcon className="h-6 w-6" />
                    </button>
                     <h1 className="text-xl font-bold text-brand-800">Zenith Portal</h1>
                    <div>{/* Placeholder for other icons */}</div>
                </div>
            </div>
        </header>
    );
};

const DashboardLayout: React.FC = () => {
  const { role } = useParams<{ role: string }>();
  const [isSidebarOpen, setSidebarOpen] = useState(false);

  if (!role || !Object.values(UserRole).includes(role as UserRole)) {
    return <div>Invalid Role</div>;
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar role={role as UserRole} isSidebarOpen={isSidebarOpen} setSidebarOpen={setSidebarOpen} />
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header onMenuClick={() => setSidebarOpen(true)} />
        <main className="flex-1 overflow-x-hidden overflow-y-auto bg-gray-100 p-4 sm:p-6 lg:p-8">
          <div className="lg:ml-64">
             <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
