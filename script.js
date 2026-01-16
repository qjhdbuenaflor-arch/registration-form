const form = document.getElementById("regForm");
const successBox = document.getElementById("successBox");
const clearBtn = document.getElementById("clearBtn");

// Helpers
function setError(id, message) {
  const el = document.getElementById(id);
  if (el) el.textContent = message || "";
}

function markInvalid(inputEl, isInvalid) {
  if (!inputEl) return;
  inputEl.classList.toggle("invalid", !!isInvalid);
}

function onlyLetters(str) {
  // letters + spaces + hyphen + apostrophe (names)
  return /^[A-Za-z\s'-]+$/.test(str.trim());
}

function validUsername(str) {
  // 3-20 chars, letters/numbers/_ only
  return /^[A-Za-z0-9_]{3,20}$/.test(str.trim());
}

function validEmail(str) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(str.trim());
}

function validPhone(str) {
  // digits only, allow 10-13 digits (PH usually 11)
  return /^\d{10,13}$/.test(str.trim());
}

function validPassword(str) {
  // 8+ with at least 1 upper, 1 lower, 1 number
  return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(str);
}

function todayISO() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

// Prevent future DOB
const dob = document.getElementById("dob");
if (dob) dob.setAttribute("max", todayISO());

// Toggle show/hide password
document.querySelectorAll(".toggle").forEach(btn => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-toggle");
    const input = document.getElementById(targetId);
    if (!input) return;

    const isPassword = input.type === "password";
    input.type = isPassword ? "text" : "password";
    btn.textContent = isPassword ? "Hide" : "Show";
  });
});

function clearAllErrors() {
  const ids = [
    "err-firstName","err-lastName","err-username","err-phone","err-email",
    "err-gender","err-dob","err-country","err-company","err-homeAddress",
    "err-officeAddress","err-password","err-confirmPassword","err-terms"
  ];
  ids.forEach(id => setError(id, ""));
  document.querySelectorAll(".invalid").forEach(el => el.classList.remove("invalid"));
  successBox.style.display = "none";
  successBox.textContent = "";
}

form.addEventListener("reset", () => setTimeout(clearAllErrors, 0));
clearBtn.addEventListener("click", clearAllErrors);

// Live restrictions (UX)
["firstName","lastName"].forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener("input", () => {
    input.value = input.value.replace(/[^A-Za-z\s'-]/g, "");
  });
});

document.getElementById("phone").addEventListener("input", (e) => {
  e.target.value = e.target.value.replace(/[^\d]/g, "");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  clearAllErrors();

  const firstName = document.getElementById("firstName");
  const lastName = document.getElementById("lastName");
  const username = document.getElementById("username");
  const phone = document.getElementById("phone");
  const email = document.getElementById("email");
  const gender = document.getElementById("gender");
  const dob = document.getElementById("dob");
  const country = document.getElementById("country");
  const homeAddress = document.getElementById("homeAddress");
  const officeAddress = document.getElementById("officeAddress");
  const password = document.getElementById("password");
  const confirmPassword = document.getElementById("confirmPassword");
  const terms = document.getElementById("terms");

  let ok = true;

  // First Name
  if (!firstName.value.trim()) {
    setError("err-firstName", "First name is required.");
    markInvalid(firstName, true);
    ok = false;
  } else if (!onlyLetters(firstName.value)) {
    setError("err-firstName", "Letters only for first name.");
    markInvalid(firstName, true);
    ok = false;
  }

  // Last Name
  if (!lastName.value.trim()) {
    setError("err-lastName", "Last name is required.");
    markInvalid(lastName, true);
    ok = false;
  } else if (!onlyLetters(lastName.value)) {
    setError("err-lastName", "Letters only for last name.");
    markInvalid(lastName, true);
    ok = false;
  }

  // Username
  if (!username.value.trim()) {
    setError("err-username", "Username is required.");
    markInvalid(username, true);
    ok = false;
  } else if (!validUsername(username.value)) {
    setError("err-username", "Use 3–20 chars: letters, numbers, underscore only.");
    markInvalid(username, true);
    ok = false;
  }

  // Phone
  if (!phone.value.trim()) {
    setError("err-phone", "Phone number is required.");
    markInvalid(phone, true);
    ok = false;
  } else if (!validPhone(phone.value)) {
    setError("err-phone", "Digits only, 10–13 numbers (ex: 09XXXXXXXXX).");
    markInvalid(phone, true);
    ok = false;
  }

  // Email
  if (!email.value.trim()) {
    setError("err-email", "Email is required.");
    markInvalid(email, true);
    ok = false;
  } else if (!validEmail(email.value)) {
    setError("err-email", "Please enter a valid email.");
    markInvalid(email, true);
    ok = false;
  }

  // Gender
  if (!gender.value) {
    setError("err-gender", "Please select your gender.");
    markInvalid(gender, true);
    ok = false;
  }

  // DOB
  if (!dob.value) {
    setError("err-dob", "Date of birth is required.");
    markInvalid(dob, true);
    ok = false;
  } else if (dob.value > todayISO()) {
    setError("err-dob", "Date of birth cannot be in the future.");
    markInvalid(dob, true);
    ok = false;
  }

  // Country
  if (!country.value) {
    setError("err-country", "Please select your country.");
    markInvalid(country, true);
    ok = false;
  }

  // Addresses
  if (!homeAddress.value.trim()) {
    setError("err-homeAddress", "Home address is required.");
    markInvalid(homeAddress, true);
    ok = false;
  }
  if (!officeAddress.value.trim()) {
    setError("err-officeAddress", "Office address is required.");
    markInvalid(officeAddress, true);
    ok = false;
  }

  // Password
  if (!password.value) {
    setError("err-password", "Password is required.");
    markInvalid(password, true);
    ok = false;
  } else if (!validPassword(password.value)) {
    setError("err-password", "Password must be 8+ chars with uppercase, lowercase, and number.");
    markInvalid(password, true);
    ok = false;
  }

  // Confirm Password
  if (!confirmPassword.value) {
    setError("err-confirmPassword", "Please confirm your password.");
    markInvalid(confirmPassword, true);
    ok = false;
  } else if (confirmPassword.value !== password.value) {
    setError("err-confirmPassword", "Passwords do not match.");
    markInvalid(confirmPassword, true);
    ok = false;
  }

  // Terms
  if (!terms.checked) {
    setError("err-terms", "You must agree to the terms & conditions.");
    ok = false;
  }

  if (!ok) return;

  // Success
  successBox.style.display = "block";
  successBox.textContent = `✅ Registration successful! Welcome, ${firstName.value.trim()} (@${username.value.trim()}).`;
});
