import React from "react";

const Navbar = ({ generateArray, bubbleSort }) => {
  return (
    <div className="navbar">
      <button onClick={generateArray}>Generate Array</button>
      <button onClick={bubbleSort}>Bubble Sort</button>
    </div>
  );
};

export default Navbar;