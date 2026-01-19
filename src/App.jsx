import React, { useState } from 'react';
import Visualizer from './components/Visualizer.jsx';
import AlgorithmInfo from './components/AlgorithmInfo.jsx';

function App() {
  const [algorithm, setAlgorithm] = useState('Selection Sort');
  const [speed, setSpeed] = useState(1000);
  const [size, setSize] = useState(30);
  const [color, setColor] = useState('#BB4D00');

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold text-indigo-400 mb-2">SortCrafters</h1>
      <p className="text-lg mb-8 text-gray-300">Visualize Sorting Algorithms</p>

      {/* Controls Section */}
      <div className="bg-gray-800 p-6 rounded-2xl shadow-lg flex flex-col md:flex-row gap-6 mb-10">
        
        {/* Algorithm Selector */}
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-semibold">Select Algorithm:</span>
          <select
            onChange={(e) => setAlgorithm(e.target.value)}
            value={algorithm}
            className="bg-gray-700 text-white px-3 py-2 rounded-lg outline-none"
          >
            <option>Bubble Sort</option>
            <option>Selection Sort</option>
            <option>Insertion Sort</option>
          </select>
        </label>

        {/* Speed Control */}
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-semibold">Speed (ms):</span>
          <input
            type="range"
            min="50"
            max="2000"
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="accent-indigo-400"
          />
          <span className="text-xs mt-1 text-gray-400">{speed} ms</span>
        </label>

        {/* Array Size */}
        <label className="flex flex-col text-sm">
          <span className="mb-1 font-semibold">Array Size:</span>
          <input
            type="number"
            min="2"
            max="57"
            value={size}
            onChange={(e) => setSize(Number(e.target.value))}
            className="bg-gray-700 text-white px-3 py-2 rounded-lg outline-none"
          />
        </label>

        {/* Color Picker */}
        <label className="flex flex-col text-sm">
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-12 h-10 rounded-md cursor-pointer border border-gray-600"
          />
        </label>
      </div>

      {/* Visualizer Section */}
      <div className="w-full max-w-5xl bg-gray-800 rounded-2xl shadow-lg p-6">
        <Visualizer
          algorithm={algorithm}
          speed={speed}
          size={size}
          color={color}
        />
      </div>

       <AlgorithmInfo algorithm={algorithm} />
    

    </div>
  );
}

export default App;
