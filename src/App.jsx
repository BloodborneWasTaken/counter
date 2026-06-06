import Card from "./components/Card/Card";
import "./App.css";
import { useReducer, useState } from "react";

const INITIAL_VALUE = 0;

const counterReducer = (state, action) => {
  switch (action.type) {
    case "change":
      return state + action.payloud;
      break;

    case "reset":
      return INITIAL_VALUE;
      break;

    default:
      return "invalid action type";
      break;
  }
};

function App() {
  const [counter, dispatch] = useReducer(counterReducer, INITIAL_VALUE);

  return (
    <div className="card-list">
      <h1>hello react</h1>
      <h2>{counter}</h2>
      <div className="buttons">
        <button onClick={() => dispatch({ type: "change", payloud: +1 })}>
          +1
        </button>

        <button onClick={() => dispatch({ type: "change", payloud: -1 })}>
          -1
        </button>

        <button onClick={() => dispatch({ type: "reset" })}>reset</button>

        <button onClick={() => dispatch({ type: "change", payloud: +5 })}>
          +5
        </button>

        <button onClick={() => dispatch({ type: "change", payloud: -5 })}>
          -5
        </button>
      </div>
    </div>
  );
}

export default App;
