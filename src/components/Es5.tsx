import  { useState } from "react";

export default function Es5() {
  const quotes = [
    { name: "Học, học nữa, học mãi" },
    { name: "Thất bại là mẹ thành công" },
    { name: "Không có gì là không thể" },
    { name: "Thể thao là không ngừng bỏ cuộc" }
  ];
  const [value, setValue] = useState(quotes[0]);
  const handleChange = () => {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    setValue(quotes[randomIndex]);
  };

  return (
    <div>
      <h3>"{value.name}"</h3>
      <button onClick={handleChange}>Lấy câu nói mới</button>
    </div>
  );
}
