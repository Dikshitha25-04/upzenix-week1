
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Form from './Form';
import Success from './Success';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/success" element={<Success />} />
      </Routes>
    </div>
  );
}

export default App;
