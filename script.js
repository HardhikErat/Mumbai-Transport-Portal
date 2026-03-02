document
  .getElementById("transportForm")
  .addEventListener("submit", function (event) {
    event.preventDefault();
    validateForm();
  });

function validateForm() {
  let valid = true;

  if (!validateName()) valid = false;
  if (!validateEmail()) valid = false;
  if (!validateRoute()) valid = false;
  if (!validatePassword()) valid = false;
  if (!validateConfirmPassword()) valid = false;

  if (valid) {
    alert("Registration Successful!");
    document.getElementById("transportForm").reset();
  }
}

function validateName() {
  let name = document.getElementById("name");
  let error = document.getElementById("nameError");

  if (name.value.trim() === "") {
    error.innerText = "Name is required";
    name.classList.add("errorBorder");
    return false;
  }
  error.innerText = "";
  name.classList.remove("errorBorder");
  name.classList.add("successBorder");
  return true;
}

function validateEmail() {
  let email = document.getElementById("email");
  let error = document.getElementById("emailError");
  let pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (!pattern.test(email.value)) {
    error.innerText = "Enter valid email address";
    email.classList.add("errorBorder");
    return false;
  }
  error.innerText = "";
  email.classList.remove("errorBorder");
  email.classList.add("successBorder");
  return true;
}

function validateRoute() {
  let route = document.getElementById("route");
  let error = document.getElementById("routeError");

  if (route.value === "") {
    error.innerText = "Please select a route";
    route.classList.add("errorBorder");
    return false;
  }
  error.innerText = "";
  route.classList.remove("errorBorder");
  route.classList.add("successBorder");
  return true;
}

function validatePassword() {
  let password = document.getElementById("password");
  let error = document.getElementById("passwordError");

  if (password.value.length < 6) {
    error.innerText = "Minimum 6 characters required";
    password.classList.add("errorBorder");
    return false;
  }
  error.innerText = "";
  password.classList.remove("errorBorder");
  password.classList.add("successBorder");
  return true;
}

function validateConfirmPassword() {
  let password = document.getElementById("password").value;
  let confirm = document.getElementById("confirmPassword");
  let error = document.getElementById("confirmPasswordError");

  if (confirm.value !== password || confirm.value === "") {
    error.innerText = "Passwords do not match";
    confirm.classList.add("errorBorder");
    return false;
  }
  error.innerText = "";
  confirm.classList.remove("errorBorder");
  confirm.classList.add("successBorder");
  return true;
}

function showRoute() {
  let route = document.getElementById("routeNumber").value;
  let result = document.getElementById("routeResult");

  const routes = {
    101: "CST → Dadar → Bandra",
    102: "Andheri → Santacruz → Bandra",
    103: "Borivali → Malad → Goregaon → Andheri",
    104: "Kurla → Ghatkopar → Powai",
    105: "Colaba → Marine Drive → CST → Navi Mumbai",
  };

  if (routes[route]) {
    result.innerText = routes[route];
  } else {
    result.innerText = "Route not found in Mumbai Network";
  }
}

var stopsArray = [
  "CST",
  "Dadar",
  "Andheri",
  "Bandra",
  "Borivali",
  "Thane",
  "Kurla",
  "Powai",
  "Colaba",
  "Navi Mumbai",
];

var list = "";
for (var i = 0; i < stopsArray.length; i++) {
  list += "<li>" + stopsArray[i] + "</li>";
}
document.getElementById("stopList").innerHTML = list;

var schedule = [
  { route: "101", departure: "6:00 AM", arrival: "6:45 AM" },
  { route: "102", departure: "8:30 AM", arrival: "9:15 AM" },
  { route: "103", departure: "12:00 PM", arrival: "1:00 PM" },
  { route: "104", departure: "3:00 PM", arrival: "3:40 PM" },
  { route: "105", departure: "6:30 PM", arrival: "7:45 PM" },
];

var table = document.getElementById("scheduleTable");

for (var i = 0; i < schedule.length; i++) {
  var row = table.insertRow();
  row.insertCell(0).innerHTML = schedule[i].route;
  row.insertCell(1).innerHTML = schedule[i].departure;
  row.insertCell(2).innerHTML = schedule[i].arrival;
}

function showDelay() {
  document.getElementById("delayMessage").innerText =
    "Due to heavy Mumbai traffic, buses are delayed by 15 minutes.";
}
