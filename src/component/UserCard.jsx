import React from "react";


const UserCard = () => {
  const user = {
    name: "Jane Doe",
    email: "jane.doe@example.com",
    role: "Admin",
    isActive: true,
  };

  return (
    <div className="user-card">
      <div className="user-card__header">
        <h3 className="user-card__name">{user.name}</h3>
        <span
          className={`user-card__status ${
            user.isActive ? "active" : "inactive"
          }`}
        >
          {user.isActive ? "Active" : "Inactive"}
        </span>
      </div>

      <p className="user-card__text">📧 {user.email}</p>
      <p className="user-card__text">👤 Role: {user.role}</p>
    </div>
  );
};

export default UserCard;
