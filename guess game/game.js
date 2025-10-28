
const startButton = document.querySelector("#startButton");
const guessedButton = document.querySelector("#gussedButton");
const feedback = document.querySelector('#feedback');
const attempts_Left = document.querySelector('#attemptsLeft');
const gameArea = document.querySelector("#gameArea");
let randomNumber;
let attempts = 0;
let maxAttempts;


// jaise user the no if attemopts 

startButton.addEventListener("click", function () {
    maxAttempts = parseInt(document.querySelector("#maxAttempts").value);
    
    randomNumber = Math.floor((Math.random() * 100 )+ 1);
  gameArea.style.display = "block";
  feedback.textContent = "";
  attempts_Left.textContent = maxAttempts;
  console.log(randomNumber);
});


guessedButton.addEventListener("click", function () {
    let userGussed = parseInt(document.querySelector("#userGuess").value);
    console.log(randomNumber);
    console.log(userGussed);

     if( isNaN(userGussed) || userGussed <= 0 || userGussed > 100) {
          return feedback.textContent = "tum number nahi ho ya tum zero is kam ya fir zero ho ya 100 zyaada ho";   
     }
     
     attempts++;
     const attemptsLeft = maxAttempts - attempts;
   
     
     if(userGussed > randomNumber) {
          feedback.textContent  = "tumhare number bada hain";
     }
     else if(userGussed < randomNumber) {
          feedback.textContent  = "tumhare number chhota hain";
     }
     else {
          feedback.textContent = "tum ne sahi predict kiya hain";
          attempts_Left.textContent = 0;
          return;
      }

      if(attempts >= maxAttempts) {
          feedback.textContent = "❌ Game over";
          attempts_Left.textContent = 0;
        }
      else {
             attempts_Left.textContent = attemptsLeft;
       }
       
})
