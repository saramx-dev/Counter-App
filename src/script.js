// 1. State Management.
let savedCounts = { count: 0 };

// 2. Element Selection.
const display = document.getElementById("counter");
const actionBtns = document.getElementById("countBtn");

// 3. Optimized UI Update Function.
const updateCount = () => {
  display.textContent = savedCounts.count;

  display.classList.remove("positive", "negative", "zero");
  display.classList.add(
    savedCounts.count > 0
      ? "positive"
      : savedCounts.count < 0
        ? "negative"
        : "zero",
  );

  // animation
  display.classList.remove("animate-pop"); // Reset the animation
  void display.offsetWidth; // "Magic" line to restart CSS animations
  setTimeout(() => {
    display.classList.add("animate-pop"); // Start the animation
  }, 10);
};

// 4. Event Delegation (One listener for all buttons).
actionBtns.addEventListener("click", function (e) {
  // Check if a button was actually clicked.
  if (e.target.tagName !== "BUTTON") return;

  const action = e.target.id;
  switch (action) {
    case "increase":
      savedCounts.count += 1;
      break;
    case "decrease":
      savedCounts.count -= 1;
      break;
    case "reset":
      savedCounts.count = 0;
      break;
    case "save":
      localStorage.setItem("counts", JSON.stringify(savedCounts));
      // simple alert for user feedback.
      console.log("Progress saved.");
      break;
    case "load":
      const savedData = JSON.parse(localStorage.getItem("counts"));
      // checks if savedData exists and has a count, otherwise defaults to 0
      savedCounts.count = savedData?.count ?? 0;
      console.log(savedData ? "Data loaded!" : "No data found, starting at 0.");
      break;
  }

  // Update the screen once after any action.
  updateCount();
});

// Initial call to set state on load.
updateCount();
