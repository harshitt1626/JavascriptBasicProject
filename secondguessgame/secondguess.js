

const userAttempt= document.querySelector("#maxAttempts");
const start_btn = document.querySelector("#startbtn");
const container = document.querySelector(".second-con");
const userpredict = document.querySelector("#predictnum");
const submitbtn = document.querySelector("#submitbtn");
const display = document.querySelector("#display"); console.log(display);
const attempsleft=document.querySelector("#attemptsLeft");
console.log(attempsleft);
let randomNumber;
let maxAttempts ;
let attemps = 0;

start_btn.addEventListener("click",function(){
     maxAttempts = parseInt(userAttempt.value);
     randomNumber = Math.floor( (Math.random()*100)+ 1);
     container.style.display="block";
     display.textContent = "";
     attempsleft.textContent = userAttempt.value;
     console.log(randomNumber);
});


submitbtn.addEventListener("click", function(){
    let usernum = parseInt(userpredict.value);
    console.log(usernum);
    if(isNaN(usernum) || usernum <=0  || usernum > 100 ){
        return display.textContent ="Sahi num daalo";
    }
    attemps++ ;
    const attemps__left= maxAttempts - attemps ;

    if(usernum > randomNumber) {
        display.textContent  = "tumhare number bada hain";
     }
     else if(usernum < randomNumber) {
          display.textContent  = "tumhare number chhota hain";
     }
     else {
          display.textContent = "tum ne sahi predict kiya hain";
          attempsleft.textContent = 0;
          return;
      }

      if(attemps >= maxAttempts) {
          display.textContent = "❌ Game over";
          attempsleft.textContent = 0;
        }
      else {
            
             attempsleft.textContent = attemps__left;
       }
       
})


