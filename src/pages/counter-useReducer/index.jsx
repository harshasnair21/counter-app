import React from "react";
import "./index.css";
import { useReducer } from "react";
const initialState = { count: 0 };

function reducer(state, action) {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
}
function Counter1() {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <div className=" counter1-container d-flex justify-content-center align-items-center vh-100">
      <div
        className=" counter-box border border-secondary border-3 rounded d-flex flex-column justify-content-center align-items-center  gap-4"
        style={{
          margin: 0,
          padding: 32,
          boxShadow: "0 0 16px #eee",
        }}
      >
        <h1 className="fs-1 fw-bold">Counter App</h1>
        <span className="fs-2 fw-bold">{state.count}</span>
        <div className="d-flex gap-3">
          <button
            onClick={() => {
              dispatch({ type: "increment" });
            }}
            type="button"
            className="btn btn-success"
          >
            Increment
          </button>
          <button
            onClick={() => {
              dispatch({ type: "decrement" });
            }}
            type="button"
            className="btn btn-danger"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
}

export default Counter1;
