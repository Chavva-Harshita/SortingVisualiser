import React, { useState, useEffect, useRef } from "react";
import Sidebar from "./sidebar";

import { getBubbleSortAnimations } from "../algorithms/bubblesort";
import { getSelectionSortAnimations } from "../algorithms/selectionsort";
import { getInsertionSortAnimations } from "../algorithms/insertionsort";
import { getQuickSortAnimations } from "../algorithms/quicksort";
import { getMergeSortAnimations } from "../algorithms/mergesort";

const SortingVisualizer = () => {
  const [array, setArray] = useState([]);
  const [speed, setSpeed] = useState(30);
  const [isSorting, setIsSorting] = useState(false);
  const barsRef = useRef([]);

  useEffect(() => {
    generateArray(40);
  }, []);

  const generateArray = (size) => {
    const newArray = [];
    for (let i = 0; i < size; i++) {
      newArray.push(Math.floor(Math.random() * 300) + 20);
    }
    setArray(newArray);
    // Clear refs
    barsRef.current = barsRef.current.slice(0, newArray.length);
  };

  const setCustomArray = (arr) => {
    setArray(arr);
    barsRef.current = barsRef.current.slice(0, arr.length);
  };

  const animate = (index, timeoutIds) => {
    if (index >= timeoutIds.length) {
      // All animations complete
      setTimeout(() => {
        setIsSorting(false);
        // Color all bars green
        barsRef.current.forEach(bar => {
          if (bar) bar.style.backgroundColor = "green";
        });
      }, 100);
      return;
    }

    const step = timeoutIds[index];
    const [a, b, type] = step.animation;

    setTimeout(() => {
      if (type === "compare") {
        if (barsRef.current[a]) barsRef.current[a].style.backgroundColor = "orange";
        if (barsRef.current[b]) barsRef.current[b].style.backgroundColor = "orange";
      } else if (type === "revert") {
        if (barsRef.current[a]) barsRef.current[a].style.backgroundColor = "";
        if (barsRef.current[b]) barsRef.current[b].style.backgroundColor = "";
      } else if (type === "swap" || type === "overwrite") {
        if (type === "swap" && b !== undefined) {
          [array[a], array[b]] = [array[b], array[a]];
        } else if (type === "overwrite") {
          array[a] = b;
        }
        setArray([...array]);

        // Height update will happen on re-render via key/style
      } else if (type === "sorted") {
        if (barsRef.current[a]) barsRef.current[a].style.backgroundColor = "green";
      }

      animate(index + 1, timeoutIds);
    }, step.time);
  };


  const runAnimations = async (animations) => {
    if (isSorting) return;
    setIsSorting(true);

    // Build timed steps
    const timeoutIds = animations.map((animation, i) => ({
      animation,
      time: i * speed,
      timeoutId: null
    }));

    animate(0, 0);
  };

  const bubbleSort = () => {
    const animations = getBubbleSortAnimations(array);
    runAnimations(animations);
  };

  const selectionSort = () => {
    const animations = getSelectionSortAnimations(array);
    runAnimations(animations);
  };

  const insertionSort = () => {
    const animations = getInsertionSortAnimations(array);
    runAnimations(animations);
  };

  const quickSort = () => {
    const animations = getQuickSortAnimations(array);
    runAnimations(animations);
  };

  const mergeSort = () => {
    const animations = getMergeSortAnimations(array);
    runAnimations(animations);
  };

  return (
    <div className="container">
      <Sidebar
        generateArray={generateArray}
        setCustomArray={setCustomArray}
        bubbleSort={bubbleSort}
        selectionSort={selectionSort}
        insertionSort={insertionSort}
        quickSort={quickSort}
        mergeSort={mergeSort}
        setSpeed={setSpeed}
        speed={speed}
        isSorting={isSorting}
      />

      <div className="array-container">
        {array.map((value, idx) => (
          <div
            key={idx}
            ref={(el) => { barsRef.current[idx] = el; }}
            className="bar"
            style={{
              height: `${value}px`,
              width: `${Math.max(600 / array.length, 5)}px`,
            }}
          >
            <span className="text-xs text-white">{value}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SortingVisualizer;

