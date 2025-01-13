import React from "react";
import "./sortingVisualizer.css";


export default class SortingVisualizer extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      array: [],
    };
  }

  componentDidMount() {
    this.resetArray();
  }

  resetArray() {
    const array = [];
    for (let i = 0; i < 300; i++) {
      array.push(randomIntFromInterval(5, 700));
    }
    this.setState({ array });
  }

  // MERGE SORT
  mergeSort() {
    const animations = [];
    const auxiliaryArray = [...this.state.array];
    this.mergeSortHelper(auxiliaryArray, 0, auxiliaryArray.length - 1, animations);
    
    // Animate the sorting process
    for (let i = 0; i < animations.length; i++) {
      const [barOneIdx, barTwoIdx, newHeight] = animations[i];
      setTimeout(() => {
        const arrayBars = document.getElementsByClassName("array-bar");
        arrayBars[barOneIdx].style.height = `${newHeight}px`;
        arrayBars[barTwoIdx].style.height = `${newHeight}px`;
        arrayBars[barOneIdx].style.backgroundColor = "orange"; // Comparison color
        arrayBars[barTwoIdx].style.backgroundColor = "orange"; // Comparison color
        setTimeout(() => {
          arrayBars[barOneIdx].style.backgroundColor = "turquoise"; // Reset color
          arrayBars[barTwoIdx].style.backgroundColor = "turquoise"; // Reset color
        }, 50);
      }, i * 10); // Adjust animation speed by changing the multiplier
    }
    
    this.setState({ array: auxiliaryArray });
  }
  
  mergeSortHelper(array, startIdx, endIdx, animations) {
    if (startIdx >= endIdx) return;
  
    const midIdx = Math.floor((startIdx + endIdx) / 2);
    this.mergeSortHelper(array, startIdx, midIdx, animations);
    this.mergeSortHelper(array, midIdx + 1, endIdx, animations);
  
    this.merge(array, startIdx, midIdx, endIdx, animations);
  }
  
  merge(array, startIdx, midIdx, endIdx, animations) {
    let i = startIdx;
    let j = midIdx + 1;
    let k = 0;
    const tempArray = [];
  
    while (i <= midIdx && j <= endIdx) {
      if (array[i] <= array[j]) {
        tempArray[k++] = array[i++];
      } else {
        tempArray[k++] = array[j++];
      }
    }
  
    while (i <= midIdx) {
      tempArray[k++] = array[i++];
    }
  
    while (j <= endIdx) {
      tempArray[k++] = array[j++];
    }
  
    for (let idx = 0; idx < tempArray.length; idx++) {
      const actualIdx = startIdx + idx;
      animations.push([actualIdx, actualIdx, tempArray[idx]]);
      array[actualIdx] = tempArray[idx];
    }
  }

  // QUICK SORT
  quickSort() {
    const animations = [];
    const array = [...this.state.array];
    this.quickSortHelper(array, 0, array.length - 1, animations);
    
    for (let i = 0; i < animations.length; i++) {
      const arrayBars = document.getElementsByClassName("array-bar");
      const [barOneIdx, barTwoIdx, type] = animations[i];
  
      setTimeout(() => {
        if (type === "compare") {
          // Change bar colors for comparison
          arrayBars[barOneIdx].style.backgroundColor = "yellow"; // Comparison color
          arrayBars[barTwoIdx].style.backgroundColor = "yellow"; // Comparison color
          setTimeout(() => {
            arrayBars[barOneIdx].style.backgroundColor = "turquoise"; // Reset color
            arrayBars[barTwoIdx].style.backgroundColor = "turquoise"; // Reset color
          }, 50);
        } else if (type === "swap") {
          // Swap the heights of the bars
          const tempHeight = arrayBars[barOneIdx].style.height;
          arrayBars[barOneIdx].style.height = arrayBars[barTwoIdx].style.height;
          arrayBars[barTwoIdx].style.height = tempHeight;
        }
      }, i * 2); // Adjust animation speed
    }
  
    setTimeout(() => {
      this.setState({ array });
    }, animations.length * 2);
  }
  
  quickSortHelper(array, low, high, animations) {
    if (low < high) {
      const pivotIdx = this.partition(array, low, high, animations);
      this.quickSortHelper(array, low, pivotIdx - 1, animations);
      this.quickSortHelper(array, pivotIdx + 1, high, animations);
    }
  }
  
  partition(array, low, high, animations) {
    const pivot = array[high];
    let i = low - 1;
  
    for (let j = low; j < high; j++) {
      animations.push([j, high, "compare"]);
      if (array[j] < pivot) {
        i++;
        animations.push([i, j, "swap"]);
        [array[i], array[j]] = [array[j], array[i]];
      }
      animations.push([j, high, "compare"]); // Revert color after comparison
    }
  
    animations.push([i + 1, high, "swap"]);
    [array[i + 1], array[high]] = [array[high], array[i + 1]];
    return i + 1;
  }

  // HEAP SORT
  heapSort() {
    const animations = [];
    const array = [...this.state.array];
    const n = array.length;
  
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
      this.heapify(array, n, i, animations);
    }
  
    // Extract elements one by one
    for (let i = n - 1; i > 0; i--) {
      [array[0], array[i]] = [array[i], array[0]];
      animations.push([0, i, array[0]]);
      animations.push([i, 0, array[i]]);
      this.heapify(array, i, 0, animations);
    }
  
    // Animate the sorting process
    for (let i = 0; i < animations.length; i++) {
      const [barOneIdx, barTwoIdx, newHeight] = animations[i];
      setTimeout(() => {
        const arrayBars = document.getElementsByClassName("array-bar");
        arrayBars[barOneIdx].style.height = `${newHeight}px`;
        arrayBars[barTwoIdx].style.height = `${newHeight}px`;
        arrayBars[barOneIdx].style.backgroundColor = "pink"; // Comparison color
        arrayBars[barTwoIdx].style.backgroundColor = "pink"; // Comparison color
        setTimeout(() => {
          arrayBars[barOneIdx].style.backgroundColor = "turquoise"; // Reset color
          arrayBars[barTwoIdx].style.backgroundColor = "turquoise"; // Reset color
        }, 50);
      }, i * 10); // Adjust animation speed
    }
  
    this.setState({ array });
  }
  
  heapify(array, n, i, animations) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
  
    if (left < n && array[left] > array[largest]) largest = left;
    if (right < n && array[right] > array[largest]) largest = right;
  
    if (largest !== i) {
      [array[i], array[largest]] = [array[largest], array[i]];
      animations.push([i, largest, array[i]]);
      animations.push([largest, i, array[largest]]);
      this.heapify(array, n, largest, animations);
    }
  }

  // BUBBLE SORT
  bubbleSort() {
    const animations = [];
    const array = [...this.state.array];
  
    for (let i = 0; i < array.length - 1; i++) {
      for (let j = 0; j < array.length - i - 1; j++) {
        animations.push([j, j + 1, "compare"]);
        if (array[j] > array[j + 1]) {
          animations.push([j, j + 1, "swap"]);
          [array[j], array[j + 1]] = [array[j + 1], array[j]];
        }
        animations.push([j, j + 1, "revert"]); // Revert colors after comparison
      }
    }
  
    for (let i = 0; i < animations.length; i++) {
      const arrayBars = document.getElementsByClassName("array-bar");
      const [barOneIdx, barTwoIdx, type] = animations[i];
  
      setTimeout(() => {
        if (type === "compare") {
          arrayBars[barOneIdx].style.backgroundColor = "red"; // Comparison color
          arrayBars[barTwoIdx].style.backgroundColor = "red"; // Comparison color
          setTimeout(() => {
            arrayBars[barOneIdx].style.backgroundColor = "turquoise"; // Reset color
            arrayBars[barTwoIdx].style.backgroundColor = "turquoise"; // Reset color
          }, 50);
        } else if (type === "swap") {
          const tempHeight = arrayBars[barOneIdx].style.height;
          arrayBars[barOneIdx].style.height = arrayBars[barTwoIdx].style.height;
          arrayBars[barTwoIdx].style.height = tempHeight;
        } else if (type === "revert") {
          arrayBars[barOneIdx].style.backgroundColor = "turquoise";
          arrayBars[barTwoIdx].style.backgroundColor = "turquoise";
        }
      }, i * 1); // Faster animations for large arrays
    }
  
    setTimeout(() => {
      this.setState({ array });
    }, animations.length * 1);
  }

  render() {
    const { array } = this.state;
    return (
      <div className="main-container">
                    <div className="github-link">
          <a
            href="https://github.com/ARMANANS1218"
            target="_blank"
            rel="noopener noreferrer"
            className="github-link-text"
          >
            GitHub
          </a>
        </div>
        <div className="array-container">
          {array.map((value, idx) => (
            <div
              className="array-bar"
              key={idx}
              style={{ height: `${value}px` }}
            ></div>
          ))}
        </div>
        <div className="btn">
          <button onClick={() => this.resetArray()}>Generate New Array</button>
          <button onClick={() => this.mergeSort()}>Merge Sort</button>
          <button onClick={() => this.quickSort()}>Quick Sort</button>
          <button onClick={() => this.heapSort()}>Heap Sort</button>
          <button onClick={() => this.bubbleSort()}>Bubble Sort</button>
        </div>
      </div>
    );
  }
}

function randomIntFromInterval(min, max) {
  return Math.floor(Math.random() * (max - min + 1) + min);
}
