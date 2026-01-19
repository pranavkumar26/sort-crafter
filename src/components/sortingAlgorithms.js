
export const bubbleSort = async (array, setArray, setActiveIndices, speed) => {
  let arr = [...array];
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      setActiveIndices([j, j + 1]);
      await new Promise((resolve) => setTimeout(resolve, Math.max(10, 2000 - speed)));

      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        setArray([...arr]);
      }
    }
  }
  setActiveIndices([]);
};

// Selection Sort
export const selectionSort = async (array, setArray, setActiveIndices, speed) => {
  let arr = [...array];
  let n = arr.length;

  for (let i = 0; i < n; i++) {
    let minIdx = i;
    for (let j = i + 1; j < n; j++) {
      setActiveIndices([minIdx, j]);
      await new Promise((resolve) => setTimeout(resolve, Math.max(10, 2000 - speed)));

      if (arr[j] < arr[minIdx]) minIdx = j;
    }
    [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
    setArray([...arr]);
  }
  setActiveIndices([]);
};

// Insertion Sort
export const insertionSort = async (array, setArray, setActiveIndices, speed) => {
  let arr = [...array];
  let n = arr.length;

  for (let i = 1; i < n; i++) {
    let key = arr[i];
    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      setActiveIndices([j, j + 1]);
      await new Promise((resolve) => setTimeout(resolve, Math.max(10, 2000 - speed)));

      arr[j + 1] = arr[j];
      j = j - 1;
      setArray([...arr]);
    }
    arr[j + 1] = key;
    setArray([...arr]);
  }
  setActiveIndices([]);
};
