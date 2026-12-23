let count = 0;

// Get the counter element
let counter = document.getElementById("counter");

// Function to update the counter
function updateCounter() {
  counter.innerText = count;

  if (count > 0) {
    counter.style.color = "green";
  } else if (count < 0) {
    counter.style.color = "red";
  } else {
    counter.style.color = "black";
  }
}

// Increment function
function increment() {
  count++;
  updateCounter();
}

// Decrement function
function decrement() {
  count--;
  updateCounter();
}

// Reset function
function reset() {
  count = 0;
  updateCounter();
}
