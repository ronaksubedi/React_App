import React, { useEffect, useState } from "react";

export default function Test() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selected, setSelected] = useState(null);

  useEffect(() => {
    let mounted = true;
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Network response was not ok");
        return res.json();
      })
      .then((data) => {
        if (mounted) {
          setItems(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (mounted) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      mounted = false;
    };
  }, []);

  return (
    <div style={{ padding: 16 }}>
      <h2>Users (fetched)</h2>

      {loading && <div>Loading...</div>}
      {error && <div style={{ color: "red" }}>Error: {error}</div>}

      {!loading && !error && (
        <div>
          {items.map((u) => (
            <div key={u.id} style={{ marginBottom: 10 }}>
              <span>
                {u.name} — {u.email}
              </span>
              <button style={{ marginLeft: 10 }} onClick={() => setSelected(u)}>
                Show Details
              </button>
            </div>
          ))}
        </div>
      )}

      {selected && (
        <div
          style={{
            marginTop: 12,
            padding: 10,
            background: "#f9f9f9",
            borderRadius: 6,
          }}
        >
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <strong>{selected.name}</strong>
            <button onClick={() => setSelected(null)}>Close</button>
          </div>
          <div>Username: {selected.username}</div>
          <div>Email: {selected.email}</div>
          <div>Phone: {selected.phone}</div>
          <div>Website: {selected.website}</div>
          <div>Company: {selected.company?.name}</div>
          <div>
            Address: {selected.address?.suite}, {selected.address?.street},{" "}
            {selected.address?.city}
          </div>
        </div>
      )}
    </div>
  );
}
