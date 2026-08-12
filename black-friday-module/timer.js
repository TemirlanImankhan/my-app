// black-friday-module/timer.js
export function initTimer(deadline) {
    const timerElement = document.getElementById('timer');

    function updateTimer() {
        const total = Date.parse(deadline) - Date.parse(new Date());
        
        if (total <= 0) {
            timerElement.innerHTML = "Акция завершена!";
            return;
        }

        const seconds = Math.floor((total / 1000) % 60);
        const minutes = Math.floor((total / 1000 / 60) % 60);
        const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
        const days = Math.floor(total / (1000 * 60 * 60 * 24));

        timerElement.innerHTML = `${days}д : ${hours}ч : ${minutes}м : ${seconds}с`;
    }

    updateTimer();
    setInterval(updateTimer, 1000);
}