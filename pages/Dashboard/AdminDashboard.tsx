import React, { useState } from 'react';
import UserList from '../../components/Users/UserList';
import UserForm from '../../components/Users/userform';
import type { User, UserRole } from '../../context/AuthContext';


const AdminDashboard: React.FC = () => {
  // Sample users — replace with real data fetching or context
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Alice', email: 'alice@example.com', role: 'admin' },
    { id: '2', name: 'Bob', email: 'bob@example.com', role: 'manager' },
  ]);

  // State to track which user is being edited; null means add new user
  const [editingUser, setEditingUser] = useState<User | null>(null);

  // Show/hide form
  const [showForm, setShowForm] = useState(false);

  // Handle save (both add and edit)
  const handleSave = (user: { id: string; name: string; email: string; role: UserRole }) => {
    if (user.id) {
      // Edit existing user
      setUsers(prev =>
        prev.map(u => (u.id === user.id ? { ...u, ...user } : u))
      );
    } else {
      // Add new user
      const newUser = { ...user, id: Date.now().toString() };
      setUsers(prev => [...prev, newUser]);
    }
    setShowForm(false);
    setEditingUser(null);
  };

  // Handle delete
  const handleDelete = (id: string) => {
    setUsers(prev => prev.filter(u => u.id !== id));
  };

  // Handle edit click
  const handleEdit = (user: User) => {
    setEditingUser(user);
    setShowForm(true);
  };

  // Handle add new user click
  const handleAddNew = () => {
    setEditingUser(null);
    setShowForm(true);
  };

  // Cancel form
  const handleCancel = () => {
    setShowForm(false);
    setEditingUser(null);
  };

  return (
    <section>
      <h2 className="text-2xl font-semibold mb-4">User Management</h2>

      {!showForm && (
        <>
          <button
            onClick={handleAddNew}
            className="mb-4 bg-green-600 text-white py-2 px-4 rounded hover:bg-green-700"
          >
            Add New User
          </button>
          <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
        </>
      )}

      {showForm && (
        <UserForm
          userToEdit={editingUser ?? undefined}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </section>
  );
};

export default AdminDashboard;
