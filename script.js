const timer = document.querySelector("#timer");
const startBtn = document.querySelector("#startBtn");
const stopBtn = document.querySelector("#stopBtn");

let count = 0;
let timerId = null;

// Boshlash tugmasi bosilganda
startBtn.addEventListener("click", () => {
    // Agar timer allaqachon ishlayotgan bo'lsa, qayta ochilib ketishining oldini olamiz
    if (timerId !== null) return;

    timerId = setInterval(() => {
        count++;
        timer.textContent = count;
    }, 1000);
});

// To'xtatish tugmasi bosilganda
stopBtn.addEventListener("click", () => {
    clearInterval(timerId);
    timerId = null; // Timerni tozalagandan keyin o'zgaruvchini bo'shatamiz
});