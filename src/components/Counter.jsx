import "../css/counter.css";

import { useStore } from "../store/store";

function Counter() {
  const { count, countPlus, countMinus, resetCount } = useStore();

  return (
    <div className="wrapper-counter">
      <button
        onClick={countMinus}
        style={count === 0 ? { opacity: 0.4 } : { opacity: 1 }}
        className="btn-mainus"
      >
        -
      </button>
      <div
        style={count === 0 ? { color: "red" } : { color: "gray" }}
        className="count"
      >
        {count}
      </div>
      <button onClick={countPlus} className="btn-plus">
        +
      </button>
      <button onClick={resetCount} className="btn-reset">
        Reset
      </button>
    </div>
  );
}

export default Counter;
