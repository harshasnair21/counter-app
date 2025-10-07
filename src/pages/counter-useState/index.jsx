import "./index.css";
import { useState } from "react";
const Counter = () => {
  const [count, setCount] = useState(0);
  const handleCount = (type) => {
    if (type === "increment") {
      {
        setCount(count + 1);
      }
    } else {
      if (type === "decrement") {
        setCount(count - 1);
      }
    }
  };
  return (
    <div className=" d-flex justify-content-center align-items-center vh-100">
      <div
        className=" counter-box border border-secondary border-3 rounded d-flex flex-column justify-content-center align-items-center  gap-4"
        style={{
          margin: 0,
          // minWidth: 450,

          padding: 32,
          boxShadow: "0 0 16px #eee",
        }}
      >
        <h1 className="fs-1 fw-bold">Counter App</h1>
        <span className="fs-2 fw-bold">{count}</span>
        <div className="d-flex gap-3">
          <button
            onClick={() => handleCount("increment")}
            handleCount="increment"
            type="button"
            className="btn btn-success"
          >
            Increment
          </button>
          <button
            onClick={() => handleCount("decrement")}
            type="button"
            className="btn btn-danger"
          >
            Decrement
          </button>
        </div>
      </div>
    </div>
  );
};

export default Counter;
