import React, { useState } from "react";

export default function Es4() {
  const [data, setData] = useState({ name: "", email: "" });
  const [error, setError] = useState({ name: "", email: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    if (value === "") {
      setError({ ...error, [name]: "Không được bỏ trống" });
    } else {
      setError({ ...error, [name]: "" });
    }
    if (name === "email") {
      if (!value.includes("@") || value.indexOf("@") === 0) {
        setError({ ...error, email: "Email không hợp lệ" });
      } else {
        setError({ ...error, email: "" });
      }
    }
    setData({ ...data, [name]: value });
  };

  const handleSave = () => {
    if (!data.name || !data.email || error.name || error.email) {
      alert("Form còn lỗi, không thể lưu!");
    } else {
      alert("Lưu thành công: " + JSON.stringify(data));
    }
  };

  return (
    <div>
      <div>
        <input
          type="text"
          name="name"
          placeholder="Nhập tên..."
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{error.name}</p>
      </div>

      <div>
        <input
          type="text"
          name="email"
          placeholder="Nhập email..."
          onChange={handleChange}
        />
        <p style={{ color: "red" }}>{error.email}</p>
      </div>

      <button onClick={handleSave}>Save</button>
    </div>
  );
}
