import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increase = () => setCount(count + 1);
  const decrease = () => setCount(count - 1);
  const reset = () => setCount(0);

  return (
    <div className="p-4 border rounded-xl shadow-md text-center">
      <h2 className="text-xl font-bold mb-2">Counter</h2>
      <p className="text-2xl mb-4">{count}</p>

      <div className="space-x-2">
        <button onClick={increase} className="px-3 py-1 bg-green-500 text-white rounded">+</button>
        <button onClick={decrease} className="px-3 py-1 bg-red-500 text-white rounded">-</button>
        <button onClick={reset} className="px-3 py-1 bg-gray-500 text-white rounded">Reset</button>
      </div>
    </div>
  );
};

export default Counter;