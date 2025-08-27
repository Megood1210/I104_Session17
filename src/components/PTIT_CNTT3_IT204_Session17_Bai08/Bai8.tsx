import React, { useState } from "react";

export default function Bai8() {
  const [hobbies, setHobbies] = useState<string[]>([]);

  const options = ["Đi chơi", "Code", "Bơi lội", "Nhảy dây"];

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;

    if (event.target.checked) {
      setHobbies([...hobbies, value]);
    } else {
      setHobbies(hobbies.filter((h) => h !== value));
    }
  };

  return (
    <div style={{ fontFamily: "sans-serif", margin: "20px", marginLeft:"600px" }}>
      <p>
        Sở thích: [{hobbies.join(", ")}]
      </p>

      {options.map((opt) => (
        <div key={opt}>
          <label>
            <input
              type="checkbox"
              value={opt}
              onChange={handleChange}
              checked={hobbies.includes(opt)}
            />
            {opt}
          </label>
        </div>
      ))}
    </div>
  );
}