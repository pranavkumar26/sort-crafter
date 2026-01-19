import React, { useEffect, useState } from "react";
import { bubbleSort, selectionSort, insertionSort } from "./sortingAlgorithms";

function Visualizer({ algorithm, speed, size, color }) {
  const [array, setArray] = useState([]);
  const [activeIndices, setActiveIndices] = useState([]);

  // Generate random array whenever size changes
  useEffect(() => {
    resetArray();
  }, [size]);

  const resetArray = () => {
    const newArr = Array.from({ length: size }, () =>
      Math.floor(Math.random() * 300) + 20
    );
    setArray(newArr);
    setActiveIndices([]);
  };

  const startSorting = async () => {
    if (algorithm === "Bubble Sort")
      await bubbleSort(array, setArray, setActiveIndices, speed);
    else if (algorithm === "Selection Sort")
      await selectionSort(array, setArray, setActiveIndices, speed);
    else if (algorithm === "Insertion Sort")
      await insertionSort(array, setArray, setActiveIndices, speed);
  };

  return (
    <div className="flex flex-col items-center w-full">
      {/* Buttons */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={resetArray}
          className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg text-white font-semibold"
        >
          Generate New Array
        </button>
        <button
          onClick={startSorting}
          className="px-4 py-2 bg-green-500 hover:bg-green-600 rounded-lg text-white font-semibold"
        >
          Start {algorithm}
        </button>
      </div>

      {/* Bars */}
      <div className="flex justify-center items-end gap-1 h-80 w-full max-w-5xl border-t border-gray-700">
        {array.map((value, idx) => {
          const isActive = activeIndices.includes(idx);
          return (
            <div
              key={idx}
              style={{
                height: `${value}px`,
                backgroundColor: isActive ? "#f87171" : color,
                width: `${Math.max(4, 600 / size)}px`,
              }}
              className="rounded-t-md transition-all duration-100"
            ></div>
          );
        })}
      </div>
    </div>
  );
}

export default Visualizer;
