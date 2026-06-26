let seconds = 0;
let minutes = 0;
let hours = 0;

let timer = null;
let lapCount = 1;

const display = document.getElementById("display");
const laps = document.getElementById("laps");

function updateDisplay() {

    let h = hours < 10 ? "0" + hours : hours;
    let m = minutes < 10 ? "0" + minutes : minutes;
    let s = seconds < 10 ? "0" + seconds : seconds;

    display.innerText = `${h}:${m}:${s}`;
}

function stopwatch() {

    seconds++;

    if(seconds === 60){
        seconds = 0;
        minutes++;
    }

    if(minutes === 60){
        minutes = 0;
        hours++;
    }

    updateDisplay();
}

document.getElementById("startBtn").addEventListener("click", () => {

    if(timer !== null){
        clearInterval(timer);
    }

    timer = setInterval(stopwatch, 1000);
});

document.getElementById("pauseBtn").addEventListener("click", () => {
    clearInterval(timer);
});

document.getElementById("resetBtn").addEventListener("click", () => {

    clearInterval(timer);

    seconds = 0;
    minutes = 0;
    hours = 0;

    lapCount = 1;

    updateDisplay();

    laps.innerHTML = "";
});

document.getElementById("lapBtn").addEventListener("click", () => {

    const li = document.createElement("li");

    li.innerText = `Lap ${lapCount} : ${display.innerText}`;

    laps.appendChild(li);

    lapCount++;
});

updateDisplay();