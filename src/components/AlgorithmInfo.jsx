import React from "react";

const algorithms = {
  "Bubble Sort": {
    theory:
      "Bubble Sort is a simple comparison-based sorting algorithm. It repeatedly steps through the list, compares adjacent elements and swaps them if they are in the wrong order.",
    pseudocode: `
for i from 0 to n-1:
    for j from 0 to n-i-1:
        if arr[j] > arr[j+1]:
            swap arr[j] and arr[j+1]`,
    timeComplexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
    },
  },
  "Selection Sort": {
    theory:
      "Selection Sort divides the input list into two parts: the sublist of items already sorted and the sublist of items remaining to be sorted. It repeatedly selects the minimum element from the unsorted sublist and moves it to the end of the sorted sublist.",
    pseudocode: `
for i from 0 to n-1:
    minIndex = i
    for j from i+1 to n:
        if arr[j] < arr[minIndex]:
            minIndex = j
    swap arr[i] and arr[minIndex]`,
    timeComplexity: {
      best: "O(n^2)",
      average: "O(n^2)",
      worst: "O(n^2)",
    },
  },
  "Insertion Sort": {
    theory:
      "Insertion Sort builds the final sorted array one item at a time. It takes each element and inserts it into its correct position among the already sorted elements.",
    pseudocode: `
for i from 1 to n-1:
    key = arr[i]
    j = i-1
    while j >= 0 and arr[j] > key:
        arr[j+1] = arr[j]
        j = j-1
    arr[j+1] = key`,
    timeComplexity: {
      best: "O(n)",
      average: "O(n^2)",
      worst: "O(n^2)",
    },
  },
};

const AlgorithmInfo = ({ algorithm }) => {
  const info = algorithms[algorithm];

  if (!info) return null;

  return (
    <div className="w-full text-black max-w-5xl bg-emerald-600 rounded-lg p-6 mt-8 shadow-md">
      <h2 className="text-2xl font-bold mb-4">{algorithm}</h2>
      
      <div className="mb-4">
        <h3 className="font-semibold text-lg mb-1">Theory:</h3>
        <p className="text-black-700">{info.theory}</p>
      </div>

      <div className="mb-4">
        <h3 className="font-semibold text-lg mb-1">Pseudocode:</h3>
        <pre className=" bg-amber-700 text-gray-200 p-3 rounded text-sm overflow-x-auto">
          {info.pseudocode}
        </pre>
      </div>

      <div>
        <h3 className="font-semibold text-lg mb-1">Time Complexity:</h3>
        <ul className="list-disc list-inside text-gray-700">
          <li>Best Case: {info.timeComplexity.best}</li>
          <li>Average Case: {info.timeComplexity.average}</li>
          <li>Worst Case: {info.timeComplexity.worst}</li>
        </ul>
      </div>
    </div>
  );
};

export default AlgorithmInfo;
