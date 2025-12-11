import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Success() {
  const { state } = useLocation();
  const navigate = useNavigate();

  if (!state) {
    return (
      <div style={{ padding: 20 }}>
        <h3>No data found</h3>
        <button onClick={() => navigate('/')}>Go back</button>
      </div>
    );
  }

  return (
    <div className="success-wrapper">
      <h2>Form Submitted Successfully</h2>
      <div className="card">
        {Object.entries(state).map(([k, v]) => (
          <div className="row" key={k}>
            <strong>{k}:</strong> <span>{v}</span>
          </div>
        ))}
      </div>
      <button onClick={() => navigate('/')}>Back to form</button>
    </div>
  );
}
