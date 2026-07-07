import { useEffect, useState } from "react";

function App() {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") || "light"
  );

  useEffect(() => {
    localStorage.setItem("theme", theme);
  }, [theme]);

  const changeTheme = () => {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  };

  return (
    <div
      style={{
        background: theme === "light" ? "white" : "blue",
        color: theme === "light" ? "black" : "white",
        height: "100vh",
        padding: "20px",
      }}
    >
      <h2>{theme} Mode</h2>

      <button onClick={changeTheme}>
        Toggle Theme
      </button>
    </div>
  );
}

export default App;