const redBtn = document.getElementById("redBtn");
const greenBtn = document.getElementById("greenBtn");
const blueBtn = document.getElementById("blueBtn");
const resetBtn = document.getElementById("resetBtn");

const customColorInput = document.getElementById("customColorInput");
const applyCustomBtn = document.getElementById("applyCustomBtn");

const preview = document.getElementById("preview");
const colorDisplay = document.getElementById("colorDisplay");

// Buttons list (for disabling)
const allButtons = [redBtn, greenBtn, blueBtn, applyCustomBtn];

// Disable buttons after choosing
function disableColorButtons() {
  allButtons.forEach(btn => btn.disabled = true);
}

// Enable buttons after reset
function enableColorButtons() {
  allButtons.forEach(btn => btn.disabled = false);
}

// Set background function
function applyColor(backgroundStyle, previewColor, displayText) {
  document.body.style.background = backgroundStyle;
  preview.style.background = previewColor;
  colorDisplay.textContent = displayText;

  // Micro animation
  preview.style.transform = "scale(1.15)";
  setTimeout(() => {
    preview.style.transform = "scale(1)";
  }, 200);

  // Disable after selection ✅
  disableColorButtons();
}

// Red
redBtn.addEventListener("click", () => {
  applyColor(
    "linear-gradient(135deg, #ff4b4b, #7a0000)",
    "#ff4b4b",
    "Red (#ff4b4b)"
  );
});

// Green
greenBtn.addEventListener("click", () => {
  applyColor(
    "linear-gradient(135deg, #2eff7a, #005f2b)",
    "#2eff7a",
    "Green (#2eff7a)"
  );
});

// Blue
blueBtn.addEventListener("click", () => {
  applyColor(
    "linear-gradient(135deg, #4da3ff, #001a66)",
    "#4da3ff",
    "Blue (#4da3ff)"
  );
});

// Custom color
applyCustomBtn.addEventListener("click", () => {
  const userColor = customColorInput.value.trim();

  if (userColor === "") {
    alert("⚠ Please enter a color name or HEX code!");
    return;
  }

  // Apply custom entered color ✅ (DOM)
  document.body.style.background = userColor;
  preview.style.background = userColor;
  colorDisplay.textContent = `Custom (${userColor})`;

  // Disable buttons ✅
  disableColorButtons();

  customColorInput.value = "";
});

// Reset
resetBtn.addEventListener("click", () => {
  document.body.style.background = "radial-gradient(circle at top, #0f172a, #030712)";
  preview.style.background = "rgba(255, 255, 255, 0.2)";
  colorDisplay.textContent = "Default";

  // Enable buttons again ✅
  enableColorButtons();
});
