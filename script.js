// Update this URL only when you deploy your FastAPI backend.
const API_URL =
  "https://wellnest-mental-health-prediction.onrender.com/predict";

const form = document.getElementById("wellnessForm");
const submitBtn = document.getElementById("submitBtn");
const result = document.getElementById("result");
const toastBox = document.getElementById("toast");
const nav = document.getElementById("nav");
const menuToggle = document.getElementById("menuToggle");

let toastTimer;

function showToast(message) {
  toastBox.textContent = message;
  toastBox.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { toastBox.hidden = true; }, 5000);
}

function clearFieldError(field) {
  field.classList.remove("invalid");
  const oldError = field.querySelector(".field-error");
  if (oldError) oldError.remove();
  const control = field.querySelector("input, select");
  if (control) control.removeAttribute("aria-invalid");
}

function showFieldError(control, message) {
  const field = control.closest(".field");
  clearFieldError(field);
  field.classList.add("invalid");
  control.setAttribute("aria-invalid", "true");
  const error = document.createElement("small");
  error.className = "field-error";
  error.textContent = message;
  field.appendChild(error);
}

function validateForm(data) {
  let firstInvalid = null;
  let valid = true;

  [...form.querySelectorAll("input[required], select[required]")].forEach(control => {
    clearFieldError(control.closest(".field"));
    const value = control.value.trim();
    let message = "";

    if (!value) {
      message = "This field is required.";
    } else if (control.type === "number") {
      const number = Number(value);
      const min = control.min === "" ? null : Number(control.min);
      const max = control.max === "" ? null : Number(control.max);
      if (!Number.isFinite(number)) message = "Enter a valid number.";
      else if (min !== null && number < min) message = `Enter ${min} or more.`;
      else if (max !== null && number > max) message = `Enter ${min} to ${max}.`;
      else if (control.step === "1" && !Number.isInteger(number)) message = "Enter a whole number.";
    }

    if (message) {
      valid = false;
      showFieldError(control, message);
      if (!firstInvalid) firstInvalid = control;
    }
  });

  const totalHours = Number(data.study_hours) +
    Number(data.physical_activity_hours) +
    Number(data.sleep_hours_per_night);

  if (totalHours > 24) {
    const sleepInput = form.elements.sleep_hours_per_night;
    showFieldError(sleepInput, "Study, activity and sleep hours together cannot exceed 24.");
    valid = false;
    if (!firstInvalid) firstInvalid = sleepInput;
  }

  if (firstInvalid) firstInvalid.focus();
  return valid;
}

function getFormData() {
  const data = Object.fromEntries(new FormData(form).entries());

  // Convert numeric fields to numbers for the FastAPI/Pydantic model.
  [
    "age",
    "avg_daily_usage_hours",
    "daily_unlocks",
    "study_hours",
    "physical_activity_hours",
    "sleep_hours_per_night"
  ].forEach(key => {
    data[key] = Number(data[key]);
  });

  // Keep common country names consistent with the training labels.
  const knownCountries = ["India", "USA", "Canada", "Australia", "UK", "Germany", "Mexico", "Turkey", "France"];
  const match = knownCountries.find(country => country.toLowerCase() === data.country.toLowerCase());
  if (match) data.country = match;

  return data;
}

function makeSuggestions(data) {
  const suggestions = [];

  if (data.sleep_hours_per_night < 7) {
    suggestions.push("Try keeping a regular bedtime and making enough time for rest.");
  }
  if (data.avg_daily_usage_hours >= 4) {
    suggestions.push("Consider adding one short screen-free period to your day.");
  }
  if (data.daily_unlocks >= 60) {
    suggestions.push("You could review notifications and silence the ones you do not need.");
  }
  if (data.physical_activity_hours < 1) {
    suggestions.push("Try adding a little movement you enjoy, such as a short walk.");
  }
  if (data.study_hours >= 8) {
    suggestions.push("Short breaks between study sessions may help make your routine more balanced.");
  }
  if (data.stress_level === "High" || data.stress_level === "Very High") {
    suggestions.push("Consider talking with someone you trust or a student counsellor.");
  }
  suggestions.push("Check in with yourself regularly. It is okay to ask for support.");

  return suggestions;
}

async function requestPrediction(data) {
  let response;

  try {
    response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
  } catch (error) {
    throw new Error("Could not connect to the prediction service. Make sure your FastAPI server is running.");
  }

  if (!response.ok) {
    if (response.status === 422) {
      throw new Error("The API could not validate these answers. Check that the form options match your backend.");
    }
    throw new Error(`Prediction service error (${response.status}). Check your FastAPI terminal.`);
  }

  const responseData = await response.json();
  const score = responseData.predicted_mental_health_score;

  if (typeof score !== "number" || !Number.isFinite(score)) {
    throw new Error("The API response did not contain a valid predicted_mental_health_score.");
  }

  return score;
}

function displayResult(score, data) {
  document.getElementById("score").textContent = score.toFixed(2);

  const tipsList = document.getElementById("tips");
  tipsList.replaceChildren();

  makeSuggestions(data).forEach(suggestion => {
    const item = document.createElement("li");
    item.textContent = suggestion;
    tipsList.appendChild(item);
  });

  result.hidden = false;
  result.scrollIntoView({ behavior: "smooth", block: "start" });
  result.focus({ preventScroll: true });
}

form.addEventListener("input", event => {
  const field = event.target.closest(".field");
  if (field) clearFieldError(field);
});

form.addEventListener("change", event => {
  const field = event.target.closest(".field");
  if (field) clearFieldError(field);
});

form.addEventListener("submit", async event => {
  event.preventDefault();

  const data = getFormData();
  if (!validateForm(data)) {
    showToast("Please check the highlighted fields.");
    return;
  }

  result.hidden = true;
  submitBtn.disabled = true;
  submitBtn.textContent = "Calculating your score...";

  try {
    const score = await requestPrediction(data);
    displayResult(score, data);
  } catch (error) {
    showToast(error.message);
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = 'Get my wellness score <span aria-hidden="true">↗</span>';
  }
});

form.addEventListener("reset", () => {
  setTimeout(() => {
    form.querySelectorAll(".field").forEach(clearFieldError);
    result.hidden = true;
    toastBox.hidden = true;
  }, 0);
});

document.getElementById("retakeBtn").addEventListener("click", () => {
  form.reset();
  document.getElementById("check").scrollIntoView({ behavior: "smooth" });
});

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.addEventListener("click", event => {
  if (event.target.closest("a")) {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }
});
