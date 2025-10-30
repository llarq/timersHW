// Створити таймер, який буде починати відлік з 1 години та зменшувати час кожну хвилину. При досягненні 30 хвилин, таймер повинен відправляти повідомлення екран про те, що залишилось менше половини часу.

const timeLeftEl = document.getElementById("timeLeft");
const timeStartEl = document.getElementById("timeStartBtn");

let timeLeft = 60;
let isRunning = false;
let timerId;

timeStartEl.addEventListener("click", onTimerStart);

function onTimerStart() {
  if (isRunning === true) {
    return
  }
  isRunning = true;
  timeLeft = 60;
  timeLeftEl.textContent = timeLeft;
  timerId = setInterval(() => {
    timeLeft -= 1;
    timeLeftEl.textContent = timeLeft;
    if (timeLeft === 30) {
      alert("Залишилось менше половини часу")
    } else if (timeLeft <= 0) {
      clearInterval(timerId)
      isRunning = false;
    };
  }, 1000)
};


// Створити таймер, який буде починати відлік з 30 секунд та зменшувати час кожну мілісекунду. При досягненні 10 секунд, таймер повинен відтворювати якусь анімацію, а при досягненні 0 секунд — виконувати певну дію, наприклад, робити кнопку почати знову активною.

const timeLeftElSecond = document.getElementById("timeLeftSecond");
const timeStartElSecond = document.getElementById('timeStartBtnSecond');

let timeLeftSecond = 30000;
let timerIdSecond;
let isRunningSecond = false

timeStartElSecond.addEventListener("click", onTimerStartSecond);

function onTimerStartSecond() {
  if (isRunningSecond === true) {
    return;
  };
  
  isRunningSecond = true;
  timeLeftSecond = 30000;
  timeStartElSecond.disabled = true;

  timeLeftElSecond.textContent = timeLeftSecond;
  timerIdSecond = setInterval(() => {
    timeLeftSecond -= 10;
    timeLeftElSecond.textContent = (timeLeftSecond / 1000);
  
    if (timeLeftSecond === 10000) {
      timeLeftElSecond.style.color = "red"
    } else if (timeLeftSecond <= 0) {
      clearInterval(timerIdSecond)
      timeStartElSecond.disabled = false;
      timeLeftElSecond.style.color = 'black'
      isRunningSecond = false;
    }
  }, 10)
}