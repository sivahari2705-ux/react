import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUsers } from "../services/api";

function Users() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    getUsers().then((res) => {
      setUsers(res.data);
    });
  }, []);

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <section className="page-panel">
      <div className="section-header">
        <div>
          <h2>Users</h2>
          <p>Find users by name and open profile details instantly.</p>
        </div>
        <input
          className="search-input"
          type="text"
          placeholder="Search users..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <div className="list-grid">
        {filteredUsers.map((user) => (
          <article key={user.id} className="user-card">
            <Link to={`/users/${user.id}`} className="user-link">
              <h3>{user.name}</h3>
            </Link>
            <p>{user.email}</p>
            <p className="user-company">{user.company?.name}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Users;