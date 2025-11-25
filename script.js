var timer = 60; 
var score = 0;
var hitrn = 0;


//Function to increase the score
function increaseScore(){
    score += 10;
    document.querySelector("#scoreval").textContent = score;
}

//Function to generate a new target number
function getNewHit(){
   hitrn =  Math.floor(Math.random() * 10);
    document.querySelector("#hitval").textContent = hitrn;
}

//Function to generate bubbles with random numbers
function makeBubble() {
    var clutter = "";

for(var i = 0; i <= 175; i++) {
    var rn = Math.floor(Math.random() * 10);
    clutter += `<div class="bubble">${rn}</div>`;
}

document.querySelector("#pbtm").innerHTML = clutter;
}

//Function to run the countdown timer
function runTimer() {
  var timerint =  setInterval(function(){
        if(timer > 0) {
        timer--;
         document.querySelector("#timerval").textContent = timer;
        }
        else{
            clearInterval(timerint);
            document.querySelector("#pbtm").innerHTML = `<h1>Game Over!</h1><h2>Your Score:  ${score}</h2>`;
        }}
    , 1000);
}

//Event listener for bubble clicks
document.querySelector("#pbtm").addEventListener("click", function(event){
   var clickednum = Number(event.target.textContent); 
   if (clickednum === hitrn){
          increaseScore();
          getNewHit();
          makeBubble();
   }

    });


//Initialize the game
getNewHit();
runTimer();
makeBubble();
