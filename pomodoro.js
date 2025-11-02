var minutes = "25";
var seconds = "00";
let intervalId = null;

document.getElementById("minutes").innerHTML = minutes;
document.getElementById("seconds").innerHTML = seconds;

function StartTimer() {
  if (intervalId === null) {
    intervalId = setInterval(TimeDisplay, 1000);
  }
}

function StopTimer() {
  clearInterval(intervalId);
  intervalId = null;
}

function ResetTimer() {
  stop = true;
  minutes = "25";
  seconds = "00";
  document.getElementById("minutes").innerHTML = minutes;
  document.getElementById("seconds").innerHTML = seconds;
  clearInterval(intervalId);
  intervalId = null;
}

function TimeDisplay() {
  if (seconds == "00") {
    if (minutes == "00") {
      StopTimer();
      return;
    }
    seconds = "59";
    minutes = (parseInt(minutes) - 1).toString();
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
  } else {
    seconds = (parseInt(seconds) - 1).toString();
    if (parseInt(seconds) < 10) {
      seconds = "0" + seconds;
    }
    document.getElementById("seconds").innerHTML = seconds;
  }
}
