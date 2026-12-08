import { useReducer } from "react";
import Layout from "../../components/layout";
import { useCounter } from "../../hooks/use-counter";

type CounterState = {
  count: number;
};

type CounterAction =
  | { type: "INCREMENT" }
  | { type: "DECREMENT" }
  | { type: "RESET" }
  | { type: "SET_VALUE"; payload: number };

const initialState: CounterState = { count: 0 };

function counterReducer(
  state: CounterState,
  action: CounterAction,
): CounterState {
  switch (action.type) {
    case "INCREMENT":
      return { count: state.count + 1 };
    case "DECREMENT":
      return { count: state.count - 1 };
    case "RESET":
      return initialState;
    case "SET_VALUE":
      // TypeScript knows action.payload is a number here
      return { count: action.payload };
    default:
      // Exhaustiveness check: alerts if a new action type isn't handled
      const _exhaustiveCheck: never = action;
      return state;
  }
}

const CounterPage = () => {
  const { count, decrement, increment } = useCounter();

  const [state, dispatch] = useReducer(counterReducer, initialState);

  return (
    <Layout className="flex flex-col gap-8 items-center justify-center">
      <div className="flex items-center flex-col gap-4">
        <h2>Using custom hook</h2>
        <div className="flex items-center gap-4">
          <button
            className="size-10 bg-slate-800 text-white"
            onClick={decrement}
          >
            -
          </button>
          <input
            className="size-10 border outline-none text-center"
            type="text"
            value={count}
            disabled
          />
          <button
            className="size-10 bg-slate-800 text-white"
            onClick={increment}
          >
            +
          </button>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4">
        <h2>Using useReducer hook</h2>
        <div className="flex items-center gap-4">
          <button
            className="size-10 bg-slate-800 text-white"
            onClick={() => dispatch({ type: "DECREMENT" })}
          >
            -
          </button>
          <input
            className="size-10 border outline-none text-center"
            type="text"
            value={state.count}
            disabled
          />
          <button
            className="size-10 bg-slate-800 text-white"
            onClick={() => dispatch({ type: "INCREMENT" })}
          >
            +
          </button>
        </div>
      </div>
    </Layout>
  );
};

export default CounterPage;
