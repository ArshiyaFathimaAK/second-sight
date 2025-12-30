import React from "react";

const StyleSwitcher = ({ style, setStyle }) => {
  return (
    <div className="style-switcher">
      <button onClick={() => setStyle("painterly")}>Painterly</button>
      <button onClick={() => setStyle("cyberpunk")}>Cyberpunk</button>
      <button onClick={() => setStyle("dark")}>Dark</button>
      <button onClick={() => setStyle("glitch")}>Glitch</button>
    </div>
  );
};

export default StyleSwitcher;
