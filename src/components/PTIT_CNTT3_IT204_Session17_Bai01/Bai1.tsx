import React, { useState } from "react";

export default function Bai1() {
  const [name] = useState("Nguyễn Văn A");

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <b>Họ và tên: {name}</b>
    </div>
  );
}

