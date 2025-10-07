import React from "react";
import "./index.css";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement } from "../../redux/slices/counterSlice";
const Counter2 = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();
  return (
    <div className=" d-flex justify-content-center align-items-center vh-100">
      <div
        className=" counter-box border border-secondary border-3 rounded d-flex flex-column justify-content-center align-items-center  gap-4"
        style={{
          margin: 0,
          padding: 32,
          boxShadow: "0 0 16px #eee",
        }}
      >
        <h1 className="fs-1 fw-bold">Counter App</h1>
        <span className="fs-2 fw-bold">{count}</span>
        <div className="d-flex gap-3">
          <button
            onClick={() => dispatch(increment())}
            type="button"
            className="btn btn-success"
          >
            Increment
          </button>
          <button
            onClick={() => dispatch(decrement())}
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

export default Counter2;
