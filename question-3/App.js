import './App.css';
import { useState } from 'react';

function App() {
  // 1. Give each state a unique name (data1 and data2)
  const [data1, setInput1] = useState(0);
  const [data2, setInput2] = useState(0);

  function demo1() {
    setInput1(data1 + 1); 
  }

  function demo2() {
    setInput2(data2 - 1); 
  }

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1>Input 1: {data1}</h1>
      <h1>Input 2: {data2}</h1>

      <button onClick={demo1}>Increment Input 1</button>
      <button onClick={demo2}>Decrement Input 2</button>
    </div>
  );
}

export default App;