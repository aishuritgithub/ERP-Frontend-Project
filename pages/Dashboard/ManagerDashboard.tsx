

import { useState } from 'react';
// <-- import useState here
import UserList from '../../components/Users/UserList';
// other imports

// Define User type here or import it if you have it elsewhere
type User = {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'employee';
};

const ManagerDashboard = () => {
  // Declare the users state with some example users
  const [users, setUsers] = useState<User[]>([
    { id: '1', name: 'Alice', email: 'alice@example.com', role: 'employee' },
    { id: '2', name: 'Bob', email: 'bob@example.com', role: 'manager' },
  ]);

  const handleEdit = (user: User) => {
    console.log('Edit user:', user);
    // Add your edit logic here
  };

  const handleDelete = (userId: string) => {
    setUsers(prevUsers => prevUsers.filter(user => user.id !== userId));
  };

  return (
    <section>
      <h2>Manager Dashboard</h2>
      <UserList users={users} onEdit={handleEdit} onDelete={handleDelete} />
    </section>
  );
};

export default ManagerDashboard;
