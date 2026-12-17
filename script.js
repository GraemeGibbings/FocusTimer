let currentTime = 0;
let rv = 0;
let breakTime = 0;

document.getElementById("workStartButton").addEventListener("click", function() {
    console.log("Work timer started");
    if(rv === 0) {
        rv = setInterval(function () {
        currentTime++; 
        console.log("Current time:", currentTime);
        updateTimerDisplay(currentTime);
    }, 1000);

    }
        
});

document.getElementById("workPauseButton").addEventListener("click", function() {
    console.log("Work timer paused");
    clearInterval(rv);
    rv = 0;
});

document.getElementById("workStopButton").addEventListener("click", function() {
    console.log("Work timer stopped");
    clearInterval(rv);
    rv = 0;
    breakTime = Math.floor(currentTime / 5);
    console.log("Break time calculated:", breakTime);
    currentTime = 0;
    updateTimerDisplay(0);
});

function updateTimerDisplay(time) {
    document.getElementById("hours").textContent = String(Math.floor(currentTime / 3600)).padStart(2, '0');
    document.getElementById("minutes").textContent = String(Math.floor(currentTime / 60) % 60).padStart(2, '0');
    document.getElementById("seconds").textContent = String(currentTime % 60).padStart(2, '0');
}