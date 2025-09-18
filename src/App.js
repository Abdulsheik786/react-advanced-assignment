import React, { useEffect, useState } from "react";
import { Row, Col, Spin, message } from "antd";
import UserCard from "./components/UserCard";
import EditUserModal from "./components/EditUserModal";

export default function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");
        const data = await res.json();
        const withAvatars = data.map((u) => ({
          ...u,
          // ✅ DiceBear v7 (no more “outdated API endpoint”)
          avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${u.username}`,
        }));
        setUsers(withAvatars);
      } catch (e) {
        message.error("Failed to fetch users");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const handleEditClick = (user) => {
    setEditingUser(user);
    setIsModalOpen(true);
  };

  const handleDeleteUser = (id) => {
    setUsers((prev) => prev.filter((u) => u.id !== id));
  };

  const handleSaveUser = (values) => {
    // values has updated fields; keep original id and nested props
    setUsers((prev) =>
      prev.map((u) => (u.id === editingUser.id ? { ...u, ...values } : u))
    );
    setIsModalOpen(false);
    setEditingUser(null);
    message.success("User updated");
  };

  return (
    <div style={{ padding: 20 }}>
      {loading ? (
        <Spin size="large" style={{ display: "block", margin: "100px auto" }} />
      ) : (
        <Row gutter={[16, 16]}>
          {users.map((user) => (
            <Col key={user.id} xs={24} sm={12} md={8} lg={6}>
              <UserCard user={user} onEdit={handleEditClick} onDelete={handleDeleteUser} />
            </Col>
          ))}
        </Row>
      )}

      <EditUserModal
        open={isModalOpen}            // ✅ v5 prop
        user={editingUser}
        onCancel={() => { setIsModalOpen(false); setEditingUser(null); }}
        onSave={handleSaveUser}
      />
    </div>
  );
}
