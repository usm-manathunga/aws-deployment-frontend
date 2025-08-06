export default function UserList({ users }) {
  return (
    <div className="mt-6">
      <h2 className="text-xl font-semibold mb-3">Users</h2>
      <ul className="space-y-2">
        {users.map(user => (
          <li
            key={user.id}
            className="bg-white p-3 rounded shadow flex justify-between"
          >
            <span>{user.username}</span>
            <span className="text-sm text-gray-400">ID: {user.id}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}