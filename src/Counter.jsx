import React, { useState } from 'react';

export default function Counter() {
const [count, setCount] = useState(0);

 const increament = (value) => {
    setCount(count + value)
 }
  return (
    <>
        <div>
            <h1>{count % 2 === 0 ? "Even" : "Odd"}</h1>
        </div>
        <div>
            <h3>Counter: {count}</h3>
            <button onClick={() => increament(5)}>Increment by 5</button>
        </div>
    </>
  )
}
