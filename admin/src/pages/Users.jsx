import { useEffect, useState } from "react";
import axios from "axios";

const Users = ({ token }) => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);

  // =========================
  // Fetch users
  // =========================
  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:4000/api/user/list",
        {
          headers: { token },
        }
      );

      if (res.data.success) {
        setUsers(res.data.users);
      }
    } catch (error) {
      console.log(error);
      alert("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // Block / Unblock
  // =========================
  const toggleBlock = async (id, currentStatus) => {
    try {
      const confirmAction = window.confirm(
        currentStatus
          ? "Unblock this user?"
          : "Block this user?"
      );

      if (!confirmAction) return;

      const res = await axios.post(
        "http://localhost:4000/api/user/block",
        {
          id,
          block: !currentStatus,
        },
        {
          headers: { token },
        }
      );

      if (res.data.success) {
        fetchUsers();
      } else {
        alert(res.data.message);
      }
    } catch (error) {
      console.log(error);
      alert("Action failed");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h2>User Management</h2>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table
          border="1"
          cellPadding="10"
          style={{ width: "100%", marginTop: 20 }}
        >
          <thead>
            <tr>
              <th>#</th>
              <th>Name</th>
              <th>Email</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user, index) => (
              <tr key={user._id}>
                <td>{index + 1}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>

                <td>
                  {user.isBlocked ? (
                    <span style={{ color: "red" }}>Blocked</span>
                  ) : (
                    <span style={{ color: "green" }}>Active</span>
                  )}
                </td>

                <td>
                  <button
                    onClick={() =>
                      toggleBlock(user._id, user.isBlocked)
                    }
                    style={{
                      backgroundColor: user.isBlocked
                        ? "green"
                        : "red",
                      color: "white",
                      border: "none",
                      padding: "5px 10px",
                      cursor: "pointer",
                    }}
                  >
                    {user.isBlocked ? "Unblock" : "Block"}
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan="5" align="center">
                  No users found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default Users;
