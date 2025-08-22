import React from 'react';
import { useAuth } from '../../context/AuthContext';

const EmployeeDashboard: React.FC = () => {
  const { user } = useAuth();

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">My Profile</h2>
      <div className="bg-white p-6 rounded shadow max-w-md">
        <p><strong>Name:</strong> {user?.name}</p>
        <p><strong>Email:</strong> {user?.email}</p>
        <p><strong>Role:</strong> {user?.role}</p>
      </div>
    </section>
  );
};

export default EmployeeDashboard;
