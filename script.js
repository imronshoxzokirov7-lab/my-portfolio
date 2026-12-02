const btn = document.getElementById('contactBtn');
const info = document.getElementById('contactInfo');

btn.addEventListener('click', () => {
    info.classList.toggle('hidden');
});