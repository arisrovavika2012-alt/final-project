let workTime = 25 * 60;

let breakTime = 5 * 60;

let timeLeft = workTime;

let isWorkMode = true;

let timer;

const timerDisplay =
document.getElementById(
"timer");

const modeDisplay =
document.getElementById(
"mode");

const progressBar =
document.getElementById(
"progressBar");

function updateDisplay(){

const minutes =
Math.floor(timeLeft / 60);

const seconds =
timeLeft % 60;

timerDisplay.innerHTML =

`${minutes}:${seconds
.toString()
.padStart(2,"0")}`;

const maxTime =
isWorkMode
?
workTime
:
breakTime;

const percent =

((maxTime - timeLeft)
/
maxTime)
* 100;

progressBar.style.width =
percent + "%";}

function startTimer(){

if(timer){

return;}

timer = setInterval(()=>{

timeLeft--;

updateDisplay();

if(timeLeft <= 0){

clearInterval(timer);

timer = null;

playSound();

switchMode();}

},1000);}

function pauseTimer(){

clearInterval(timer);

timer = null;}

function resetTimer(){

pauseTimer();

timeLeft =
isWorkMode
?
workTime
:
breakTime;

updateDisplay();}

function switchMode(){

if(isWorkMode){

isWorkMode = false;

modeDisplay.innerHTML =
"Режим: Отдых";

timeLeft = breakTime;

document.body.style.background =
"#ffe4ef";}
else{

isWorkMode = true;

modeDisplay.innerHTML =
"Режим: Работа";

timeLeft = workTime;

document.body.style.background =
"#fff0f5";

}

localStorage.setItem(
"lastMode",
modeDisplay.innerHTML
);

updateDisplay();

startTimer();

}

function playSound(){

const audio =
new Audio(
"https://www.soundjay.com/buttons/sounds/button-09.mp3"
);

audio.play();

alert(
"Время вышло!"
);}

document
.getElementById("startBtn")
.addEventListener(
"click",
startTimer);

document
.getElementById("pauseBtn")
.addEventListener(
"click",
pauseTimer);

document
.getElementById("resetBtn")
.addEventListener(
"click",
resetTimer);

updateDisplay();

const savedMode =
localStorage.getItem(
"lastMode");

if(savedMode){

modeDisplay.innerHTML =
savedMode;}