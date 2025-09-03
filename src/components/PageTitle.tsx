import React, { useEffect, useState, type ChangeEvent } from "react";

export default function PageTitle() {
  const [input, setInput] = useState("");
  const [title, setTitle] = useState(window.document.title);
  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setTitle(e.target.value)
  };
  useEffect(() => {
    document.title = title
  },[title])

  return (
    <div>
      <form action="">
        <div>Chào mừng đến với trang của chúng tôi</div>

        <input
          value={input}
          onChange={handleChange}
          type="text"
          placeholder="Nhập tiêu đề của bạn"
        />

        <div>Tiêu đề của trang sẽ thay đổi dựa vào trường input trên</div>
      </form>
    </div>
  );
}
