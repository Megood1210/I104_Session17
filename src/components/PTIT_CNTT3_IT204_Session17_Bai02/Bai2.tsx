import React, { useState } from "react";

export default function Bai2() {
  const [product] = useState({
    id: 1,
    name: "Coca cola",
    price: 1000,
    quantity: 10,
  });

  return (
    <div style={{ textAlign: "center", marginTop: "20px", fontFamily: "sans-serif" }}>
        <h2>Thông tin sản phẩm</h2>
        <p style={{marginRight: "185px"}}><b>Id: {product.id}</b></p>
        <p style={{marginRight: "90px"}}><b>Name: {product.name}</b></p>
        <p style={{marginRight: "120px"}}><b>Price: {product.price} $</b></p>
        <p style={{marginRight: "125px"}}><b>Quantity: {product.quantity}</b></p>
    </div>
  );
}

