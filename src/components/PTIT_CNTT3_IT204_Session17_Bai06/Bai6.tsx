import React, { useState } from "react";

export default function Bai6() {
  const [text, setText] = useState(""); 
  const [charCount, setCharCount] = useState(0); 
  const [wordCount, setWordCount] = useState(0); 

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setText(value);
    setCharCount(value.length);

    const words = value
      .trim()
      .split(/\s+/)
      .filter((word: string) => word !== ""); 
    setWordCount(words.length);
  };

  return (
    <div style={{ textAlign: "center", marginTop: "20px", fontFamily: "sans-serif" }}>
      <textarea
        value={text}
        onChange={handleChange}
        rows={5}
        cols={40}
        style={{ padding: "8px", borderRadius: "4px", border: "1px solid #ccc" }}
      />
      <p style={{marginRight: "245px"}}>Số ký tự: {charCount}</p>
    </div>
  );
}
