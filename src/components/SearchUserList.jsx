import React, { useState, useEffect } from "react";

function SearchUserList() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState(""); // store search input
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Step 1.1: Fetch users from API
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Step 1.2: Filter users based on search input
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h1>Search User List</h1>

      {/* Step 1.3: Search input */}
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{ padding: "8px", width: "250px", marginBottom: "20px" }}
      />

      <ul style={{ listStyleType: "none", padding: 0 }}>
        {filteredUsers.map((user) => (
          <li key={user.id} style={{ marginBottom: "10px" }}>
            <strong>{user.name}</strong> - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default SearchUserList;
