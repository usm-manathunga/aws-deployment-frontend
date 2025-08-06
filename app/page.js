'use client';

import { useEffect, useState } from 'react';
import AddUserForm from './components/AddUserForm';
import UserList from './components/UserList';
import axios from 'axios';
export default function Home() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
  try {
    setLoading(true);
    console.log("Fetching users...");

    const response = await axios.get('http://174.129.180.240:5000/api/users', {
      headers: {
        'Content-Type': 'application/json',
      },
    });

    console.log(response.data); // log entire response
    setUsers(response.data.data || []);
  } catch (error) {
    console.error("Error fetching users:", error);
  } finally {
    setLoading(false);
  }
};

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <main className="p-6 max-w-xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">User Management</h1>
      <AddUserForm onUserAdded={fetchUsers} />
      {loading ? (
        <p className="text-center mt-6">Loading users...</p>
      ) : (
        <UserList users={users} />
      )}
    </main>
  );
}
