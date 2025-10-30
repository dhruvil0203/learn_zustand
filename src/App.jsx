import { useEffect } from "react";
import "./App.css";
import useCounter from "./store/Counter.js";
import useTheme from "./store/Theme.js";

function App() {
  const { count, increment, decrement, defaultCount } = useCounter();
  const { theme, themeSwitch } = useTheme();

  useEffect(() => {
    if (theme === "dark") {
      document.body.style.backgroundColor = "#121212";
      document.body.style.color = "#ffffff";
    } else {
      document.body.style.backgroundColor = "#ffffff";
      document.body.style.color = "#000000";
    }
  }, [theme]);

  return (
    <div>
      <button onClick={themeSwitch}>{theme === "dark" ? "☀️" : "🌙"}</button>
      <h2>Counter App</h2>
      <p>Count: {count}</p>
      <button onClick={increment} style={{ marginRight: "10px" }}>
        Increment
      </button>
      <button onClick={decrement} style={{ marginRight: "10px" }}>
        Decrement
      </button>
      <button onClick={defaultCount}>Reset</button>
    </div>
  );
}

export default App;
