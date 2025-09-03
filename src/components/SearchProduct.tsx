import React, { useState, type ChangeEvent } from "react";

interface Product {
  id: number;
  name: string;
  description: string;
}

export default function SearchProduct() {
  const data:Product[] = [
    {
      id: 1,
      name: "Apple iPhone 13",
      description: "Smartphone mới nhất của Apple",
    },
    {
      id: 2,
      name: "Samsung Galaxy S21",
      description: "Smartphone flagship của Samsung",
    },
    {
      id: 3,
      name: "OnePlus 9 Pro",
      description: "Smartphone hiệu suất cao từ OnePlus",
    },
    {
      id: 4,
      name: "Google Pixel 6",
      description: "Điện thoại thông minh của Google",
    },
    {
      id: 5,
      name: "Xiaomi Mi 11",
      description: "Điện thoại thông minh giá rẻ",
    },
  ];

  const [input,setInput] = useState("");
  const [status,setStatus] = useState(false)

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
    setStatus(e.target.value === "" ? false : true)
  }

  const filterData = data.filter((element) => element.description.toLowerCase().includes(input.toLowerCase()) || element.name.toLowerCase().includes(input.toLowerCase()))
 return (
    <div className="container">
      <div className="search-box">
        <h2>Tìm kiếm sản phẩm</h2>
        <input type="text" onChange={handleChange} placeholder="Nhập sản phẩm cần tìm kiếm..." />
      </div>
      {status && <div>{filterData.length} Kết quả tìm kiếm bằng "{input}" cho thấy</div>}
      <div className="product-list">
        {status ? data.map((element) => (
          <div key={element.id} className="product-card">
            <div className="product-name">{element.name}</div>
            <div className="product-description">{element.description}</div>
          </div>
        )) : 
        filterData.map((element) => (
          <div key={element.id} className="product-card">
            <div className="product-name">{element.name}</div>
            <div className="product-description">{element.description}</div>
          </div>
        ))
        }
      </div>
    </div>
  );
}
