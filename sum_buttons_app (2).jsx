// Estructura lista para subir a Vercel

// package.json mínimo para React + Tailwind
{
  "name": "sum-buttons-app",
  "version": "1.0.0",
  "private": true,
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-scripts": "5.0.1",
    "tailwindcss": "^3.3.2"
  },
  "scripts": {
    "start": "react-scripts start",
    "build": "react-scripts build",
    "test": "react-scripts test",
    "eject": "react-scripts eject"
  }
}

// tailwind.config.js mínimo
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}", "./public/index.html"],
  theme: { extend: {} },
  plugins: [],
};

// src/App.js
import { useState } from "react";
import './index.css'; // importa Tailwind

export default function App() {
  const [total, setTotal] = useState(0);
  const valores = [1.0, 1.5, 2.0, 2.5, 3.0, 4.0];

  const handleClick = (valor) => setTotal(prev => parseFloat((prev + valor).toFixed(2)));
  const handleReset = () => setTotal(0);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 p-6 space-y-6">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-64 text-center">
        <p className="text-3xl font-bold text-green-600">{total.toFixed(2)}</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {valores.map((v, i) => (
          <button key={i} onClick={() => handleClick(v)} className="w-32 h-20 text-2xl font-semibold bg-blue-500 text-white rounded-2xl shadow-lg hover:bg-blue-600 transition">
            {v.toFixed(2)}
          </button>
        ))}
      </div>
      <button onClick={handleReset} className="w-64 h-14 text-xl font-semibold bg-red-500 text-white rounded-2xl shadow-lg hover:bg-red-600 transition">
        Reiniciar
      </button>
    </div>
  );
}

// src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);

// public/index.html
<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Sum Buttons App</title>
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>

// src/index.css
@tailwind base;
@tailwind components;
@tailwind utilities;
