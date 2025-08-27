import React, { useState } from "react";

export default function Bai4() {
  const [showTitle, setShowTitle] = useState(false);

  const handleToggle = () => {
    setShowTitle(!showTitle); 
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px", fontFamily:"sans-serif" }}>
      <button style={{
        border: "1px solid #dfdfdf", 
        borderRadius: "5px", 
        color: "#3e47a6",
        padding: "10px",
        backgroundColor: "white",
        width: "60px"
        }} onClick={handleToggle}>
        {showTitle ? "Ẩn" : "Hiện"}
      </button>

      {showTitle && <p style={{marginLeft: "50px"}}>Tiêu đề văn bản</p>}
    </div>
  );
}

