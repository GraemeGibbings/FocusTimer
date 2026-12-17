let currentTime = 0;
let rv = 0;
document.getElementById("workStartButton").addEventListener("click", function() {
    console.log("Work timer started");
    if(rv === 0) {
        rv = setInterval(function () {
        currentTime++; 
        console.log("Current time:", currentTime);
        document.getElementById("hours").textContent = String(Math.floor(currentTime / 3600)).padStart(2, '0');
        document.getElementById("minutes").textContent = String(Math.floor(currentTime / 60) % 60).padStart(2, '0');
        document.getElementById("seconds").textContent = String(currentTime % 60).padStart(2, '0');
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
    currentTime = 0;
    document.getElementById("hours").textContent = "00";
    document.getElementById("minutes").textContent = "00";
    document.getElementById("seconds").textContent = "00";
});