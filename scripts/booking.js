/********* create variables *********/
let costPerDay = 35;
let dayCounter = 0;

let monday = document.getElementById("monday");
let tuesday = document.getElementById("tuesday");
let wednesday = document.getElementById("wednesday");
let thursday = document.getElementById("thursday");
let friday = document.getElementById("friday");

let fullButton = document.getElementById("full");
let halfButton = document.getElementById("half");
let clearButton = document.getElementById("clear-button");
let calculatedCost = document.getElementById("calculated-cost");

/********* colour change days of week *********/
function selectDay(dayElement) {
  if (!dayElement.classList.contains("clicked")) {
    dayElement.classList.add("clicked");
    dayCounter += 1;
    calculate();
  }
}

monday.addEventListener("click", function () {
  selectDay(monday);
});
tuesday.addEventListener("click", function () {
  selectDay(tuesday);
});
wednesday.addEventListener("click", function () {
  selectDay(wednesday);
});
thursday.addEventListener("click", function () {
  selectDay(thursday);
});
friday.addEventListener("click", function () {
  selectDay(friday);
});

/********* clear days *********/
function clearDays() {
  monday.classList.remove("clicked");
  tuesday.classList.remove("clicked");
  wednesday.classList.remove("clicked");
  thursday.classList.remove("clicked");
  friday.classList.remove("clicked");
  dayCounter = 0;
  calculate();
}

clearButton.addEventListener("click", clearDays);

/********* change rate *********/
function setHalfDay() {
  costPerDay = 20;
  halfButton.classList.add("clicked");
  fullButton.classList.remove("clicked");
  calculate();
}

function setFullDay() {
  costPerDay = 35;
  fullButton.classList.add("clicked");
  halfButton.classList.remove("clicked");
  calculate();
}

halfButton.addEventListener("click", setHalfDay);
fullButton.addEventListener("click", setFullDay);

/********* calculate *********/
function calculate() {
  let totalCost = dayCounter * costPerDay;
  calculatedCost.innerHTML = totalCost;
}
