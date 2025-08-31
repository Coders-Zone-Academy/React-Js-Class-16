import { useState } from "react";

import "./App.css";
import Card from "./components/Card";
import User from "./components/User";
import Button from "./components/Button";

function App() {
  const [count, setCount] = useState(0);
  let name = "friday";

  return (
    <div>
      <h1>root component</h1>
      <Card />
      <User name={name} />
      <Button />
    </div>
  );
}

export default App;
