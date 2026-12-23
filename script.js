let currentTime = 0;
let rv = 0;
let breakTime = 0;
let working = true;
let startTime = 0;
let breakEnd = 0;
let topicList = JSON.parse(localStorage.getItem("topicList")) || [];

topicList.forEach(topic => {
    const option = document.createElement("option");
    option.value = topic;
    option.textContent = topic;
    document.getElementById("topicSelect").appendChild(option);
});

document.getElementById("workStartButton").addEventListener("click", function () {
    if (working === true) {
        startWorkTimer();
    }
    else {
        startBreakTimer();
    }

});

function startWorkTimer() {
    if (rv === 0) {
        startTime = Date.now() - (currentTime * 1000);
        document.getElementById("topicSelect").disabled = true;
        rv = setInterval(function () {
            currentTime = Math.floor((Date.now() - startTime) / 1000);
            console.log("Current time:", currentTime);
            updateTimerDisplay(currentTime);
        }, 1000);
     }
}

document.getElementById("add").addEventListener("click", function () {
    const newTopicInput = document.getElementById("newTopicInput");
    const newTopic = newTopicInput.value.trim();
    if (newTopic !== "" && !topicList.includes(newTopic)) {
        const option = document.createElement("option");
        option.value = newTopic;
        option.textContent = newTopic;
        document.getElementById("topicSelect").appendChild(option);
        topicList.push(newTopic);
        localStorage.setItem("topicList", JSON.stringify(topicList));
        newTopicInput.value = "";
    }
});


function startBreakTimer() {
    if(breakTime <= 0){
        switchMode();
        return;
    }
    if (rv === 0){

        breakEnd = Date.now() + (breakTime * 1000);
        rv = setInterval(function () {
            breakTime = Math.ceil((breakEnd - Date.now()) / 1000);
            if (breakTime <= 0) {
                clearInterval(rv);
                rv = 0;
                switchMode();
            }

            console.log("Current time:", breakTime);
            updateTimerDisplay(breakTime);
        }, 1000);
    }
}

document.getElementById("workPauseButton").addEventListener("click", function () {
    console.log("Work timer paused");
    clearInterval(rv);
    rv = 0;
});

document.getElementById("workStopButton").addEventListener("click", function () {
    console.log("Work timer stopped");
    document.getElementById("topicSelect").disabled = false;
    clearInterval(rv);
    rv = 0;
    breakTime = Math.floor(currentTime / 5);
    switchMode();
    console.log("Break time calculated:", breakTime);
    let currentTopic = document.getElementById("topicSelect").value;
    let currentWorkTime = parseInt(localStorage.getItem(currentTopic)) || 0;
    currentWorkTime += currentTime;
    localStorage.setItem(currentTopic, currentWorkTime);
    currentTime = 0;
    updateTimerDisplay(breakTime);
});

function switchMode() {
    let workingId = document.getElementById("workingIdentifier");
    if(working === true){
        workingId.textContent = "Break time!";
        working = false;
    }
    else{
        workingId.textContent = "Working...";
        working = true;
    }
}

function updateTimerDisplay(time) {
    document.getElementById("hours").textContent = String(Math.floor(time / 3600)).padStart(2, '0');
    document.getElementById("minutes").textContent = String(Math.floor(time / 60) % 60).padStart(2, '0');
    document.getElementById("seconds").textContent = String(time % 60).padStart(2, '0');
}
