import React, { useState } from "react";

const Sidebar = ({
  generateArray,
  setCustomArray,
  bubbleSort,
  selectionSort,
  insertionSort,
  quickSort,
  mergeSort,
  setSpeed,
  speed,
  isSorting
}) => {
  const [input, setInput] = useState("");
  const [size, setSize] = useState(40);

  const handleCustomArray = () => {
    const arr = input
      .split(",")
      .map((num) => num.trim())
      .filter((num) => num !== "")
      .map((num) => Number(num))
      .filter((num) => !isNaN(num));

    if (arr.length === 0) {
      alert("Invalid input! Use format like: 5,3,8,1");
      return;
    }

    setCustomArray(arr);
  };

  const isButtonDisabled = isSorting;

  return (
    <div className="sidebar">
      <h2>Controls</h2>

      <button onClick={() => generateArray(size)} disabled={isButtonDisabled}>
        Generate Random Array
      </button>

      <div>
        <label>Array Size: {size}</label>
        <input
          type="range"
          min="10"
          max="100"
          value={size}
          onChange={(e) => setSize(Number(e.target.value))}
          disabled={isButtonDisabled}
        />
      </div>

      <div>
        <label>Speed: {speed}ms</label>
        <input
          type="range"
          min="1"
          max="100"
          value={speed}
          onChange={(e) => setSpeed(Number(e.target.value))}
          disabled={isButtonDisabled}
        />
      </div>

      <div>
        <input
          type="text"
          placeholder="e.g. 5,3,8,1"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          disabled={isButtonDisabled}
        />
        <button onClick={handleCustomArray} disabled={isButtonDisabled}>
          Set Custom Array
        </button>
      </div>

      <h3>Algorithms</h3>
      <button onClick={bubbleSort} disabled={isButtonDisabled}>
        Bubble Sort
      </button>
      <button onClick={selectionSort} disabled={isButtonDisabled}>
        Selection Sort
      </button>
      <button onClick={insertionSort} disabled={isButtonDisabled}>
        Insertion Sort
      </button>
      <button onClick={quickSort} disabled={isButtonDisabled}>
        Quick Sort
      </button>
      <button onClick={mergeSort} disabled={isButtonDisabled}>
        Merge Sort
      </button>
    </div>
  );
};

export default Sidebar;

