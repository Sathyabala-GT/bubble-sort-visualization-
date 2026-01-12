let array = [];
let initialArray = [];
let isSorting = false;
let swapCount = 0;
let iterationCount = 0;

// DOM elements
const arrayContainer = document.getElementById("arrayContainer");
const generateBtn = document.getElementById("generateBtn");
const sortBtn = document.getElementById("sortBtn");
const resetBtn = document.getElementById("resetBtn");
const speedRange = document.getElementById("speedRange");
const speedValue = document.getElementById("speedValue");
const swapCounter = document.getElementById("swapCount");
const themeToggle = document.getElementById("themeToggle");
const iterationDisplay = document.getElementById("iteration");
const comparingIndicesDisplay = document.getElementById("comparingIndices");
const progressBar = document.getElementById("progressBar");
const arrayCountDisplay = document.getElementById("arrayCount");
const arraySizeRange = document.getElementById("arraySizeRange");
const arraySizeValue = document.getElementById("arraySizeValue");

// Generate array dynamically
function generateArray() {
  if (isSorting) return;
  const size = parseInt(arraySizeRange.value);
  array = Array.from({ length: size }, () => Math.floor(Math.random() * 100) + 5);
  initialArray = [...array];
  swapCount = 0;
  iterationCount = 0;
  updateStatus([-1, -1]);
  updateProgress(0);
  renderArray();
}

// Render bars dynamically
function renderArray(comparing = [], swapped = [], sorted = []) {
  arrayContainer.innerHTML = "";
  const size = array.length;
  const barWidth = Math.floor(arrayContainer.clientWidth / size - 4);
  array.forEach((value, idx) => {
    const bar = document.createElement("div");
    bar.classList.add("array-bar");
    bar.style.height = `${value * 3}px`;
    bar.style.width = `${barWidth}px`;
    bar.innerText = size <= 30 ? value : "";
    
    if (sorted.includes(idx)) bar.classList.add("sorted");
    else if (swapped.includes(idx)) bar.style.backgroundColor = "orange";
    else if (comparing.includes(idx)) bar.style.backgroundColor = "red";
    else bar.style.backgroundColor = "blue";

    arrayContainer.appendChild(bar);
  });
}

// Sleep
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

// Update status
function updateStatus(comparing = [-1, -1]) {
  iterationDisplay.innerText = `Iteration: ${iterationCount}`;
  comparingIndicesDisplay.innerText = `Comparing: ${comparing[0]} & ${comparing[1]}`;
  swapCounter.innerText = swapCount;
  arrayCountDisplay.innerText = array.length;
}

// Update progress bar
function updateProgress(percent) {
  progressBar.style.width = `${percent}%`;
}

// Bubble Sort with progress
async function bubbleSort() {
  isSorting = true;
  generateBtn.disabled = true;
  sortBtn.disabled = true;
  resetBtn.disabled = true;

  const n = array.length;
  const totalComparisons = (n * (n - 1)) / 2;
  let completedComparisons = 0;
  let sortedIndices = [];

  for (let j = 0; j < n - 1; j++) {
    iterationCount = j + 1;

    for (let i = 0; i < n - 1 - j; i++) {
      updateStatus([i, i + 1]);
      renderArray([i, i + 1], [], sortedIndices);
      await sleep(speedRange.value);

      if (array[i] > array[i + 1]) {
        [array[i], array[i + 1]] = [array[i + 1], array[i]];
        swapCount++;
        renderArray([], [i, i + 1], sortedIndices);
        await sleep(speedRange.value);
      }

      completedComparisons++;
      updateProgress(Math.floor((completedComparisons / totalComparisons) * 100));
    }

    sortedIndices.push(n - 1 - j);
    renderArray([], [], sortedIndices);
  }

  sortedIndices.push(0);
  renderArray([], [], sortedIndices);
  updateStatus([-1, -1]);
  updateProgress(100);

  isSorting = false;
  generateBtn.disabled = false;
  sortBtn.disabled = false;
  resetBtn.disabled = false;
}

// Reset array
function resetArray() {
  if (isSorting) return;
  array = [...initialArray];
  swapCount = 0;
  iterationCount = 0;
  updateStatus([-1, -1]);
  updateProgress(0);
  renderArray();
}

// Toggle theme
function toggleTheme() {
  document.body.classList.toggle("dark");
  document.body.classList.toggle("light");
}

// Event listeners
generateBtn.addEventListener("click", generateArray);
sortBtn.addEventListener("click", bubbleSort);
resetBtn.addEventListener("click", resetArray);
speedRange.addEventListener("input", () => {
  speedValue.innerText = speedRange.value + "ms";
});
themeToggle.addEventListener("click", toggleTheme);
arraySizeRange.addEventListener("input", () => {
  arraySizeValue.innerText = arraySizeRange.value;
  generateArray();
});

// Initialize
generateArray();
