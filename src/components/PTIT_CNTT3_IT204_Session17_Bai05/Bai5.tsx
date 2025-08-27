import React, { useState } from "react";

export default function Bai5() {
  const [value, setValue] = useState("");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue(e.target.value);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px", fontFamily: "sans-serif" }}>
      <input 
        type="text" 
        value={value} 
        onChange={handleChange} 
        placeholder="Nhập nội dung"
        style={{
        border: "1px solid #dfdfdf", 
        borderRadius: "5px", 
        color: "#3e47a6",
        padding: "10px",
        backgroundColor: "white",
        width: "150px"
        }}
      />
      <p style={{marginRight: "40px"}}>{value}</p>
    </div>
  );
}

