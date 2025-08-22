import React, { useState } from 'react';
import type { UserRole } from '../../context/AuthContext';

interface UserFormProps {
  userToEdit?: {
    id: string;
    name: string;
    email: string;
    role: UserRole;
  };
  onSave: (user: { id: string; name: string; email: string; role: UserRole }) => void;
  onCancel?: () => void;
}

const UserForm: React.FC<UserFormProps> = ({ userToEdit, onSave, onCancel }) => {
  const [name, setName] = useState(userToEdit?.name || '');
  const [email, setEmail] = useState(userToEdit?.email || '');
  const [role, setRole] = useState<UserRole>(userToEdit?.role || 'employee');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      alert('Please fill in all fields.');
      return;
    }
    onSave({ id: userToEdit?.id || '', name, email, role });
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow max-w-md">
      <h2 className="text-xl font-semibold mb-4">
        {userToEdit ? 'Edit User' : 'Add User'}
      </h2>

      <label className="block mb-2">
        Name
        <input
          type="text"
          className="mt-1 block w-full border rounded p-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </label>

      <label className="block mb-2">
        Email
        <input
          type="email"
          className="mt-1 block w-full border rounded p-2"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </label>

      <label className="block mb-4">
        Role
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as UserRole)}
          className="mt-1 block w-full border rounded p-2"
          required
        >
          <option value="admin">Admin</option>
          <option value="manager">Manager</option>
          <option value="employee">Employee</option>
        </select>
      </label>

      <div className="flex space-x-4">
        <button
          type="submit"
          className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
        >
          Save
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-gray-300 py-2 px-4 rounded hover:bg-gray-400"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default UserForm;
