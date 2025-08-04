import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import MainT from "./components/MainT";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <MainT></MainT>
    </>
  );
}

export default App;
