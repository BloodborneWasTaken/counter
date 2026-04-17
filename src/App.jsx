import Card from "./components/Card/Card";
import "./App.css";
import { useState } from "react";
function App() {
  const [counter, setCounter] = useState(0);

  const plusHandller = () => {
    setCounter(counter + 1)
  }

  const plus5Handller = () => {
    setCounter(counter + 5)
  }

  const minusHandller = () => {
    setCounter(counter - 1)
  }

  const minus5Handller = () => {
    setCounter(counter - 5)
  }

  const resetHandller = () => {
    setCounter(0)
  }
  return (
    <div className="card-list">
      <h1>hello react</h1>
      <h2>{counter}</h2>
      <button onClick={plusHandller}>+1</button>
      <button onClick={minusHandller}>-1</button>
      <button onClick={resetHandller}>reset</button>
      <button onClick={plus5Handller}>+5</button>
      <button onClick={minus5Handller}>-5</button>
    </div>
  );
}

export default App;
