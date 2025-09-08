// Get elements
const display = document.getElementById("calc");
const buttons = document.querySelectorAll(".btns");
const acBtn = document.getElementById("spl-btn2");  // AC button
const equalBtn = document.getElementById("spl-btn"); // = button

// Add click event for all buttons
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    const value = btn.innerText;

    if (btn.id === "spl-btn2") {
      // Clear screen
      display.value = "";
    } 
    else if (btn.id === "spl-btn") {
      // Calculate result
      try {
        display.value = eval(display.value); 
      } catch {
        display.value = "Error";
      }
    } 
    else if (value === "<") {
      // Backspace
      display.value = display.value.slice(0, -1);
    } 
    else {
      // Append value
      display.value += value;
    }
  });
});