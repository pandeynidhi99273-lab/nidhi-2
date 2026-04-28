import React, { useState, useEffect } from 'react';

function App() {
  const [count, setCount] = useState(0);
  const [status, setStatus] = useState('idle');

  useEffect(() => {
    setStatus('updating');

    const timer = setTimeout(() => {
      setStatus('updated');
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, [count]);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '1rem' }}>
      <h1>Counter with useState and useEffect</h1>
      <p>Count: {count}</p>
      <p>Status: {status}</p>
      <button onClick={() => setCount(prevCount => prevCount + 1)}>
        Increment
      </button>
    </div>
  );
}

export default App;
