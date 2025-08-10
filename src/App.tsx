import React, { StrictMode, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import GridExample from "./components/table";
import LimitTags from "./components/filter";
import { InfiniteGridExample } from "./components/infinite";
import { Height } from "@mui/icons-material";
import CreateFormStepper from "./components/creation/form";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <CreateFormStepper />

      <h1>Vite + React</h1>
      <LimitTags />
      <div style={{ height: "50vh" }}>
        <InfiniteGridExample />
      </div>
      <div style={{ width: "1280px", height: "50vh" }}>
        {/* <GridExample /> */}
      </div>

      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.tsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  );
}

export default App;
