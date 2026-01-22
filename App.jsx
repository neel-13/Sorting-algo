import { useState } from "react";
import "./App.css";
import { bubbleSort, insertionSort, selectionSort,mergeSort, quickSort } from "./sortingAlgorithms";


function App() {
  const [array, setArray] = useState([]);

  const generateArray = () => {
    const temp = [];
    for (let i = 0; i < 20; i++) {
      temp.push(Math.floor(Math.random() * 100) + 10);
    }
    setArray(temp);
  };

  return (
    <div className="container">
      <h1>Sorting Visualizer</h1>
      <button onClick={generateArray}>Generate Array</button>

      <div className="array-container">
        {array.map((value, index) => (
          <div
            key={index}
            className="bar"
            style={{ height: `${value * 3}px` }}
          ></div>
        ))}
      </div>
      <button onClick={() => setArray(bubbleSort([...array]))}>
        Bubble Sort
      </button>
      <button onClick={() => setArray(selectionSort([...array]))}>
        Selection Sort
      </button>

      <button onClick={() => setArray(insertionSort([...array]))}>
        Insertion Sort
      </button>

      <button onClick={() => setArray(quickSort([...array]))}>
        Quick Sort
      </button>

      <button onClick={() => setArray(mergeSort([...array]))}>
        Merge Sort
      </button>



    </div>

  );
}

export default App;
