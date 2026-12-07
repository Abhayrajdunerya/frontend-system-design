import { useState } from "react";
import Circle from "./circle";
import Layout from "../../components/layout";

// Create a nested circles based on user input like below
const NestedCirclePage = () => {
  const [count, setCount] = useState<number | undefined>();
  return (
    <Layout className="flex flex-col items-center justify-center gap-8">
      <input
        type="number"
        placeholder="No. of circles"
        value={count}
        onChange={(e) => {
            if (e.target.value) setCount(Math.round(Number(e.target.value)))
            else setCount(undefined)
        }}
        className="border p-2 outline-none ring-0 w-80 self-center"
      />
      <div className="flex flex-col justify-center items-center">
        <Circle count={count} />
      </div>
    </Layout>
  );
};

export default NestedCirclePage;
