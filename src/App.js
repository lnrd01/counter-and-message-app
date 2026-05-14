import { useState } from "react";
import "./App.css";

export default function CounterApp() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="page">
      <div className="card">
        <h1 className="title">My Counter App</h1>
        <h1 className="title">By Christian Lenard Melecia</h1>

        <div className="section">
          <p className="label">Counter</p>

          <div className="count-box">
            <span className={`count-number ${count >= 5 ? "goal" : ""}`}>
              {count}
            </span>
          </div>

          <div className="button-row">
            <button className="btn btn-increase" onClick={increase}>
              Add
            </button>
            <button className="btn btn-decrease" onClick={decrease}>
              Decrease
            </button>
            <button className="btn btn-reset" onClick={reset}>
              Reset
            </button>
          </div>
        </div>

        {count >= 5 && (
          <div className="goal-box">
            🎉 Goal Reached!
          </div>
        )}

        <div className="section">
          <p className="label">Typed Message</p>
          <input
            className="text-input"
            type="text"
            placeholder="Type a message..."
            value={message}
            onChange={(e) => setMessage(e.target.value)}
          />
          {message && (
            <div className="message-box">
              {message}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}