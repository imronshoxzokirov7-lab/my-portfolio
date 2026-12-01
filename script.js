const timer = document.querySelector("#timer");
const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");
let count = 0;
let timerId = null;
startBtn.addEventListener("click", () => {
if (timerId !== null) return;
timerId = setInterval(() => {
count++;
timer.textContent = count;
}, 1000);
});
stopBtn.addEventListener("click", () => {
clearInterval(timerId);
 timerId = null; 
});