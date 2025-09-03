import React, { useState, type ChangeEvent } from "react";

export default function Exercise08() {
  const [nameUser, setName] = useState("Chưa nhập");
  const [email, setEmail] = useState("Chưa nhập");
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (name === "name") {
      setName(value);
    } else if (name === "email") {
      setEmail(value);
    }
  };
  return (
    <div>
      <form
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "15px",
          width: "200px",
        }}
        action=""
        onSubmit={handleSubmit}
      >
        <input
          type="text"
          name="name"
          onChange={handleChange}
          placeholder="Nhập Tên"
        />
        <input
          type="text"
          name="email"
          onChange={handleChange}
          placeholder="Nhập Email"
        />
      </form>

      <div>
        <div>Tên :{nameUser}</div>
        <div>Email : {email}</div>
      </div>
    </div>
  );
}
