
import React, { useEffect, useState } from 'react';
import { useAuth } from '../App';
import { UserRole, type User } from '../types';
import { api } from '../services/mockApi';

const RoleCard: React.FC<{ role: UserRole; onSelect: (user: User) => void; user: User }> = ({ role, onSelect, user }) => {
  const roleColors: Record<UserRole, string> = {
    [UserRole.Student]: 'bg-blue-500 hover:bg-blue-600',
    [UserRole.Parent]: 'bg-green-500 hover:bg-green-600',
    [UserRole.Teacher]: 'bg-purple-500 hover:bg-purple-600',
    [UserRole.Principal]: 'bg-red-500 hover:bg-red-600',
    [UserRole.Admin]: 'bg-yellow-500 hover:bg-yellow-600',
    [UserRole.Owner]: 'bg-indigo-500 hover:bg-indigo-600',
  };

  return (
    <button
      onClick={() => onSelect(user)}
      className={`flex flex-col items-center justify-center p-6 rounded-xl text-white shadow-lg transform hover:scale-105 transition-transform duration-300 ${roleColors[role]}`}
    >
      <img src={user.avatarUrl} alt={user.name} className="w-20 h-20 rounded-full mb-4 border-2 border-white" />
      <span className="text-xl font-bold capitalize">{role}</span>
      <span className="text-sm">{user.name}</span>
    </button>
  );
};

const RoleSelector: React.FC = () => {
  const { login } = useAuth();
  const [users, setUsers] = useState<Record<UserRole, User | null>>({
    [UserRole.Student]: null,
    [UserRole.Parent]: null,
    [UserRole.Teacher]: null,
    [UserRole.Principal]: null,
    [UserRole.Admin]: null,
    [UserRole.Owner]: null,
  });

  useEffect(() => {
    const fetchUsers = async () => {
      const roles = Object.values(UserRole);
      const userPromises = roles.map(role => api.getUsersByRole(role));
      const usersByRole = await Promise.all(userPromises);
      
      const firstUsers = roles.reduce((acc, role, index) => {
        acc[role] = usersByRole[index]?.[0] || null;
        return acc;
      }, {} as Record<UserRole, User | null>);
      
      setUsers(firstUsers);
    };

    fetchUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center p-4">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-extrabold text-brand-800">Welcome to Zenith</h1>
        <p className="text-gray-600 mt-2 text-lg">Please select your role to continue</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-4xl">
        {Object.values(UserRole).map(role => {
            const user = users[role];
            return user ? <RoleCard key={role} role={role} user={user} onSelect={login} /> : null;
        })}
      </div>
    </div>
  );
};

export default RoleSelector;
