const circles = document.querySelectorAll(".circle");
const nextButton = document.querySelector(".btn-next");
const previousButton = document.querySelector(".btn-previous");
const stepLines = document.querySelectorAll(".line");

let step = 1;

const displayHandler = () => {
  const savedStep = JSON.parse(localStorage.getItem("steps"));
  savedStep ? (step = savedStep) : (step = 1);
  updateSteps();
};

const updateSteps = () => {
  circles.forEach((circle, index) => {
    index < step
      ? circle.classList.add("active")
      : circle.classList.remove("active");
  });

  stepLines.forEach((line, index) => {
    index < step - 1
      ? line.classList.add("active")
      : line.classList.remove("active");
  });
  updateButtons();
};

const updateButtons = () => {
  nextButton.disabled = step === circles.length;
  previousButton.disabled = step === 1;
};

const stepHandler = (index) => {
  step = index + 1;
  updateSteps();
  localStorage.setItem("steps", step);
};

const nextHandler = () => {
  if (step < circles.length) {
    step++;
    updateSteps();
  }

  localStorage.setItem("steps", step);
};

const previousHandler = () => {
  if (step > 1) {
    step--;
    updateSteps();
  }
  localStorage.setItem("steps", step);
};

nextButton.addEventListener("click", nextHandler);

previousButton.addEventListener("click", previousHandler);

circles.forEach((circle, index) => {
  circle.addEventListener("click", () => stepHandler(index));
});

window.addEventListener("load", displayHandler);
