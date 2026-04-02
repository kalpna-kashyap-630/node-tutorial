const users = [
  { id: 1, name: "Kalpna" },
  { id: 2, name: "Simran" },
  { id: 3, name: "Ekta" },
];

function UserList() {
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
