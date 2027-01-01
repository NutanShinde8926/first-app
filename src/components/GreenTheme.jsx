import { useState } from "react";

const GreenTheme = () => {
  const [isDark, setIsDark] = useState(false);

  return (
    <div
      style={{
        backgroundColor: isDark ? "darkgreen" : "lightgreen",
        color: "white",
        padding: "20px"
      }}
    >
      <h2>Green Theme</h2>

      <p>Current Theme: {isDark ? "Dark Green" : "Light Green"}</p>

      <button onClick={() => setIsDark(!isDark)}>
        Change Theme
      </button>
    </div>
  );
};

export default GreenTheme;