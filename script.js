



function updateDisplay(value) {
    const display = document.getElementById('time-display');
    display.textContent = value;
}

let startTime = 0;
let elapsedTime = 0;
let timerId = null;

function runTimer(){
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    const seconds = Math.floor(elapsedTime / 1000) % 60;
    const minutes = Math.floor(elapsedTime / 60000) % 60;
    const hours = Math.floor(elapsedTime / 3600000);
    updateDisplay(`${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`);
}

let start = document.getElementById('start-btn');
start.addEventListener('click', () => {
    
    if (timerId !== null) return; 
    start.classList.add('active');
    startTime = Date.now() - elapsedTime;

    
    runTimer();

    timerId = setInterval(runTimer, 1000);
});

let stop = document.getElementById('stop-btn');

stop.addEventListener('click', () => {
    start.classList.remove('active');
    clearInterval(timerId);
    timerId = null; 
    
});

let reset = document.getElementById('reset-btn');
reset.addEventListener('click', () => {

    clearInterval(timerId);
    timerId = null;
    startTime = 0;
    elapsedTime = 0;
    updateDisplay('00:00:00');
});