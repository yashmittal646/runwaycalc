const toggleBtn = document.getElementById("themeToggle");
const body = document.body;

const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  body.classList.add(savedTheme);
} else {
  body.classList.add("dark-mode");
}

toggleBtn.addEventListener("click", () => {
  if (body.classList.contains("dark-mode")) {
    body.classList.remove("dark-mode");
    body.classList.add("light-mode");
    localStorage.setItem("theme", "light-mode");
  } else {
    body.classList.remove("light-mode");
    body.classList.add("dark-mode");
    localStorage.setItem("theme", "dark-mode");
  }
});

const cashInput = document.getElementById("cashInput");
const burnInput = document.getElementById("burnInput");
const resultText = document.getElementById("resultText");
const resultBox = document.getElementById("resultBox");
const calcBtn = document.getElementById("calcBtn");
const saveBtn = document.getElementById("saveBtn");
const calcSection = document.querySelector(".calcsect");
const popup = document.getElementById("popupOverlay");
const popupContent = document.getElementById("popupContent");
const popupTitle = document.getElementById("popupTitle");
const closePopup = document.getElementById("closePopup");

function calculateRunway() {
  const cash = parseFloat(cashInput.value);
  const burn = parseFloat(burnInput.value);

  if (!cash || !burn || burn === 0) {
    resultText.innerText = "Enter valid values";
    resultBox.className = "result-box";
    saveBtn.style.display = "none";
    return;
  }

  const runway = cash / burn;
  const formatted = runway.toFixed(1);
  const days = Math.floor(runway * 30);

  const today = new Date();
  const endDate = new Date(today);
  endDate.setDate(today.getDate() + days);

  const options = { day: "numeric", month: "short", year: "numeric" };
  const formattedDate = endDate.toLocaleDateString("en-IN", options);

  resultBox.classList.remove("safe", "warning", "danger");
  calcSection.classList.remove("blink-safe", "blink-warning", "blink-danger");

  if (runway >= 6) {
    resultText.innerHTML = `
      ${formatted} months (${days} days)<br>
      Runway ends on: ${formattedDate}<br>
      You're in a safe zone
    `;

    resultBox.classList.add("safe");
    saveBtn.style.display = "none";

    calcSection.classList.add("blink-safe");
  } else if (runway >= 3) {
    resultText.innerHTML = `
      ${formatted} months (${days} days)<br>
      Runway ends on: ${formattedDate}<br>
      Plan carefully
    `;

    resultBox.classList.add("warning");
    saveBtn.style.display = "block";

    calcSection.classList.add("blink-warning");
  } else {
    resultText.innerHTML = `
      ${formatted} months (${days} days)<br>
      Runway ends on: ${formattedDate}<br>
      Immediate action needed
    `;

    resultBox.classList.add("danger");
    saveBtn.style.display = "block";

    calcSection.classList.add("blink-danger");
  }
}

calcBtn.addEventListener("click", calculateRunway);

cashInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") calculateRunway();
});

burnInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") calculateRunway();
});

calcSection.addEventListener("animationend", () => {
  calcSection.classList.remove("blink-safe", "blink-warning", "blink-danger");
});

saveBtn.addEventListener("click", () => {
  const cash = parseFloat(cashInput.value);
  const burn = parseFloat(burnInput.value);
  const runway = cash / burn;

  popup.style.display = "flex";

  if (runway < 3) {
    popupTitle.innerText = " Critical Actions";

    popupContent.innerHTML = `
<strong>Immediate Actions</strong><br><br>

• Cut all non-essential expenses immediately<br>
• Pause hiring and expansion plans<br>
• Renegotiate vendor contracts<br><br>

<strong>Cash Recovery</strong><br><br>

• Raise emergency funding (bridge round)<br>
• Collect pending receivables faster<br>
• Delay outgoing payments where possible<br><br>

<strong>Survival Strategy</strong><br><br>

• Focus only on core revenue-generating activities<br>
• Reduce burn to extend runway<br>
• Re-evaluate business model if needed
`;
  } else {
    popupTitle.innerText = " Optimization Tips";

    popupContent.innerHTML = `
<strong>Optimization Tips</strong><br><br>

• Gradually reduce monthly burn<br>
• Cut low-impact expenses<br>
• Improve operational efficiency<br><br>

<strong>Growth Planning</strong><br><br>

• Increase revenue streams<br>
• Optimize pricing or sales funnel<br>
• Improve customer retention<br><br>

<strong>Preparation</strong><br><br>

• Start planning next funding round<br>
• Build financial buffer<br>
• Track cash flow weekly
`;
  }
});

popup.addEventListener("click", (e) => {
  if (e.target === popup) {
    popup.style.display = "none";
  }
});
