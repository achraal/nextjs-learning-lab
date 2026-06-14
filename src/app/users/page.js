// app/users/page.js

async function getUsers() {
  // On appelle notre API interne [cite: 229]
  const res = await fetch("http://localhost:3000/api/users");
  return res.json();
}

export default async function UsersPage() {
  const users = await getUsers(); 

  return (
    <div style={{ padding: "40px" }}>
      <h2>Liste des utilisateurs</h2>
      <ul>
        {users.map((u) => (
          <li key={u.id}>{u.name}</li> 
        ))}
      </ul>
    </div>
  );
}