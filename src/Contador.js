import React, { useState } from 'react';

const Contador = () => {
  const [count, setCount] = useState(0);

  const incrementarContador = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div style={{ padding: '2rem', borderRadius: '12px', background: '#ffffff', boxShadow: '0 4px 16px rgba(0, 0, 0, 0.08)', textAlign: 'center' }}>
      <h1>Contador: {count}</h1>
      <button
        onClick={incrementarContador}
        style={{
          padding: '0.75rem 1.5rem',
          border: 'none',
          borderRadius: '8px',
          backgroundColor: '#007bff',
          color: '#ffffff',
          cursor: 'pointer',
          fontSize: '1rem'
        }}
      >
        Clique aqui
      </button>
    </div>
  );
};

export default Contador;
