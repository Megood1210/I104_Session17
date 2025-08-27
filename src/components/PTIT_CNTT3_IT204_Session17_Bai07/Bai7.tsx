import React, { useState } from "react";

export default function Bai7() {
  const [city, setCity] = useState("");

  const cities = [
    { value: "", label: "-- Chọn thành phố --" },
    { value: "hanoi", label: "Hà Nội" },
    { value: "hanam", label: "Hà Nam" },
    { value: "ninhbinh", label: "Ninh Bình" },
    { value: "thanhhoa", label: "Thanh Hóa" },
    { value: "nghean", label: "Nghệ An" },
  ];

  return (
    <div
      style={{
        textAlign: "center",
        marginTop: "20px",
        fontFamily: "sans-serif",
      }}
    >
      <label style={{marginRight: "40px"}} htmlFor="city">
        Thành phố:{" "}
        <span>
          {city ? cities.find((c) => c.value === city)?.label : ""}
        </span>
      </label>
      <br />
      <select
        id="city"
        style={{
          padding: "8px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          marginTop: "10px",
          width:"200px"
        }}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      >
        {cities.map((c) => (
          <option key={c.value} value={c.value}>
            {c.label}
          </option>
        ))}
      </select>
    </div>
  );
}
