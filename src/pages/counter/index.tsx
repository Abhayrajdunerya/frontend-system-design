import Layout from "../../components/layout";
import { useCounter } from "../../hooks/use-counter";

const CounterPage = () => {
  const { count, decrement, increment } = useCounter();

  return (
    <Layout className="flex flex-col items-center justify-center">
      <div className="flex items-center gap-4">
        <button className="size-10 bg-slate-800 text-white" onClick={decrement}>-</button>
        <input className="size-10 border outline-none text-center" type="text" value={count} disabled />
        <button className="size-10 bg-slate-800 text-white" onClick={increment}>+</button>
      </div>
    </Layout>
  );
};

export default CounterPage;
