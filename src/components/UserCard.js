import React, { useState } from "react";
import { Card, Space } from "antd";
import {
  MailOutlined,
  PhoneOutlined,
  GlobalOutlined,
  HeartOutlined,
  HeartFilled,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";

const UserCard = ({ user, onEdit, onDelete }) => {
  const [liked, setLiked] = useState(false);

  return (
    <Card
      hoverable
      actions={[
        liked ? (
          <HeartFilled
            key="like"
            style={{ color: "red" }}
            onClick={() => setLiked(false)}
          />
        ) : (
          <HeartOutlined key="like" onClick={() => setLiked(true)} />
        ),
        <EditOutlined key="edit" onClick={() => onEdit(user)} />,
        <DeleteOutlined key="delete" onClick={() => onDelete(user.id)} />,
      ]}
    >
      {/* Avatar on top */}
      <div style={{ display: "flex", justifyContent: "center", marginBottom: 16 }}>
        <img
          src={`https://avatars.dicebear.com/v2/avataaars/${user.username}.svg?options[mood][]=happy`}
          alt={user.name}
          style={{
            width: "200px",
            height: "200px",
            borderRadius: "10px",
            background: "#f0f0f0",
            padding: "8px",
          }}
        />
      </div>

      {/* User Info */}
      <div style={{ fontWeight: 600, fontSize: 16, marginBottom: 8 }}>
        {user.name}
      </div>
      <Space direction="vertical" size={4}>
        <div>
          <MailOutlined /> {user.email}
        </div>
        <div>
          <PhoneOutlined /> {user.phone}
        </div>
        <div>
          <GlobalOutlined /> {user.website}
        </div>
      </Space>
    </Card>
  );
};

export default UserCard;
