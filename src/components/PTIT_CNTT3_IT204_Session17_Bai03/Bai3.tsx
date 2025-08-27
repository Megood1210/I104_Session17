import React, { useState } from "react";

export default function Bai3() {
  const [color, setColor] = useState("black");
  const handleChangeColor = () => {
    setColor(color === "black" ? "red" : "black");
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <p style={{ color: color, fontSize: "20px" }}>
        Tiêu đề văn bản
      </p>
      <button style={{
        border: "1px solid #dfdfdf", 
        borderRadius: "5px", 
        color: "#3e47a6",
        padding: "10px",
        backgroundColor: "white"
        }} onClick={handleChangeColor}>Thay đổi màu</button>
    </div>
  );
}

