"use strict"; 


const $startBtn = document.getElementById("start-btn");
const $guessBtn = document.getElementById("guess-btn");
const $cowBtn = document.getElementById("cow-btn");
const $output = document.getElementById("output");
const $numUsr = document.getElementById("num-usr");
const $maxUsr = document.getElementById("max-usr");

let secretNumber = 0;
let nbGuesses = 0;
let maxGuesses = 0;

function launchGame(_evt) {
  secretNumber = Math.floor(Math.random() * $maxUsr.value) + 1;
  maxGuesses = Math.ceil(Math.log($maxUsr.value)) + 1;
  nbGuesses = 0;
  $guessBtn.disabled = false;
  $output.innerHTML = "Partie lancée, trouvez le nombre secret en au plus " + maxGuesses + " coups <br>";
}

$startBtn.addEventListener("click", launchGame);

function checkGuesses() {
  const guess = Number($numUsr.value);
  nbGuesses++;
  if (guess === secretNumber){
    $output.innerHTML += "Bravo, vous avez trouvé en " + nbGuesses + " coups <br>";
    $guessBtn.disabled = true;
    return;
  }
  if (nbGuesses >= maxGuesses){
    $output.innerHTML += "Perdu le nombre etait " + secretNumber + " <br>";
    return;
  }
  if (guess > secretNumber){
    $output.innerHTML += guess + " est trop haut <br>";
  } else  {
    $output.innerHTML += guess + " est trop bas <br>";
  }
}
$guessBtn.addEventListener("click", checkGuesses);

$numUsr.addEventListener("keydown", function (evt){
  if (evt.key === "Enter"){
    checkGuesses();
  }
});

function addCow(evt) {
  console.debug(evt.x, evt.y);
  const cow = document.createElement("img");
  cow.src = "Cowicon.svg";
  cow.className = "cow";
  cow.style.left = (evt.x + window.scrollX - 25) + "px";
  cow.style.top = (evt.y + window.scrollY - 25) + "px";
  const angle = Math.random() * 360;
  cow.style.transform = "rotate(" + angle + "deg)";
  document.body.appendChild(cow);
}

function toggleCow(_evt) {
  if (document.onmousedown instanceof Function) {
    document.onmousedown = null;
  } else {
    document.onmousedown = addCow;
  }
}
$cowBtn.addEventListener("click", toggleCow);

