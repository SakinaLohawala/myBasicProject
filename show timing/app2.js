let countdownSeconds = 300;
let countdownEl = document.getElementById("countdown");

let countdownTimer = setInterval(() => {
  let mins = Math.floor(countdownSeconds / 60);
  let secs = countdownSeconds % 60;
  countdownEl.innerText = `Remaining Time :  ${mins}:${secs < 60 ? "" + secs : secs}`;

  if (countdownSeconds < 0) {
    window.location.href = "TimeOver.html";
  }
  countdownSeconds--;
}, 1000);




function updateClock() {
  let now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let ampm = hours >= 12 ? "PM" : "AM";

  let displayHour = hours % 12 || 12;
  let timeString =
    `${displayHour}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')} ${ampm}`;

  document.getElementById("clock").innerText = timeString;

  let greeting = "";
  let imgSrc = "";
  if (hours >= 5 && hours < 12) {
    greeting = "GOOD MORNING";
    imgSrc = "morning.jpg";
  } else if (hours >= 12 && hours < 17) {
    greeting = "GOOD AFTERNOON";
    imgSrc = "afternoon.jpg";
  } else if (hours >= 17 && hours < 20) {
    greeting = "GOOD EVENING";
    imgSrc = "evening.jpg";
  } else {
    greeting = "GOOD NIGHT";
    imgSrc = "night.jpg";
  }
  document.getElementById("greeting").innerText = greeting;
  document.getElementById("dayImage").src = imgSrc;
}
setInterval(updateClock, 1000);
updateClock();

 document.querySelector("#name").addEventListener("input", function(){
    this.value = this.value.replace(/[^A-Za-z]/g,"");
   
});


let captcha = "";
function generateCaptcha() {
  let chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  captcha = "";
  for (let i = 0; i < 6; i++) {
    captcha += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  document.getElementById("captchaText").innerText = captcha;
}
window.onload = generateCaptcha;


let pass = document.querySelector(".pass");
pass.addEventListener("input", function () {
  const val = pass.value;
  const lengthCheck = val.length >= 6;
  const upperCheck = /[A-Z]/.test(val);
  const lowerCheck = /[a-z]/.test(val);
  const numberCheck = /[0-9]/.test(val);
  const specialCheck = /[@$!%*?&]/.test(val);

  setValidation("lenght", lengthCheck);
  setValidation("uppercase", upperCheck);
  setValidation("lowercase", lowerCheck);
  setValidation("number", numberCheck);
  setValidation("special", specialCheck);

  const allValid = lengthCheck && upperCheck && lowerCheck && numberCheck && specialCheck;

  let p = document.getElementById("strong");
  if (allValid) {
    p.textContent = "💪 Strong Password!";
    p.style.color = "green";
  } else {
    p.textContent = "";
  }
});

function setValidation(id, valid) {
  const item = document.getElementById(id);
  item.style.color = valid ? "green" : "black";
}


const checkboxes = document.querySelectorAll(".interests input[type='checkbox']");
checkboxes.forEach(cb => {
  cb.addEventListener("change", () => {
    let checked = document.querySelectorAll(".interests input[type='checkbox']:checked");
    if (checked.length > 2) {
      cb.checked = false;
    }
  });
});


const ageInput = document.getElementById("age");
ageInput.addEventListener("input", () => {
  let value = parseInt(ageInput.value);
  if (value < 1) ageInput.value = 1;
  else if (value > 100) ageInput.value = 100;
});

const passInput = document.getElementById("password");
const  eyeBtn = document.getElementById("eyeBtn");

eyeBtn.addEventListener("click", function(){
   if(passInput.type === "password"){
    passInput.type = "text";
   }else{
    passInput.type = "password";
   }
   
});




const emailInput = document.getElementById("email");
const emailMessage = document.getElementById("emailMessage");

emailInput.addEventListener("input", () => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (regex.test(emailInput.value)) {
    emailMessage.textContent = "✅ Email is correct";
    emailMessage.style.color = "green";
    emailMessage.style.visibility = "visible";

    setTimeout(() => {
      emailMessage.style.visibility = "hidden";
    }, 5000);

  } else {
    emailMessage.textContent = "❌ Please enter a valid email";
    emailMessage.style.color = "red";
    emailMessage.style.visibility = "visible"; 
  }
});






const submitBtn = document.getElementById("submit");
submitBtn.disabled = true;

const inputs = {
  name: document.getElementById("name"),
  age: document.getElementById("age"),
  email: document.getElementById("email"),
  password: document.getElementById("password"),
  mobile: document.getElementById("mobile"),
  dob: document.getElementById("dob"),
  tob: document.getElementById("tob"),
  city: document.getElementById("city"),
  comment: document.getElementById("comment"),
  captcha: document.getElementById("captcha")
};
const genderInputs = document.querySelectorAll('input[name="gender"]');
const interestInputs = document.querySelectorAll('input[name="interest"]');

function showError(inputId, message) {
  let input = document.getElementById(inputId);
  let errorSpan = document.getElementById(inputId + "Error");
  if (!input.value.trim()) {
    errorSpan.style.display = "inline";
     errorSpan.style.visibility = "visible";
    errorSpan.textContent = message;
  } else {
    errorSpan.style.display = "none";
     errorSpan.style.visibility = "hidden";
  }
}



function isPasswordValid() {
  const val = inputs.password.value;
  return val.length >= 6 &&
    /[A-Z]/.test(val) &&
    /[a-z]/.test(val) &&
    /[0-9]/.test(val) &&
    /[@$!%*?&]/.test(val);
}

function checkFormCompletion() {
  let allFilled = true;

  for (let key in inputs) {
    if (!inputs[key].value.trim()) {
      allFilled = false;
      showError(key, `Please enter ${key}`);
    } else {
      document.getElementById(key + "Error").style.visibility = "hidden";
    }
  }//check all inpts have value

  if (!isPasswordValid()) allFilled = false;

  const genderSelected = Array.from(genderInputs).some(input => input.checked);
  if (!genderSelected) allFilled = false;

  const interestSelected = Array.from(interestInputs).filter(input => input.checked).length > 0 &&
    Array.from(interestInputs).filter(input => input.checked).length <= 2;
  if (!interestSelected) allFilled = false;

  if (inputs.captcha.value.trim() !== captcha) {
    allFilled = false;
  }
  if(emailMessage.textContent === "❌ Please enter a valid email"){
    allFilled = false;
  }

  submitBtn.disabled = !allFilled;
}


for (let key in inputs) {
  inputs[key].addEventListener("input", checkFormCompletion);
}
genderInputs.forEach(input => input.addEventListener("change", checkFormCompletion));
interestInputs.forEach(input => input.addEventListener("change", checkFormCompletion));


submitBtn.addEventListener("click", (e) => {
  e.preventDefault();

  if (inputs.captcha.value.trim() !== captcha) {
    // alert("❌ Incorrect captcha. Please try again!");
    // submitBtn.disabled = true;
    // generateCaptcha(); // regenerate captcha if wrong
    return;
  } else {
    window.location.href = "submit.html";
  }
});


window.onload = () => {
  generateCaptcha();
  checkFormCompletion();   
};