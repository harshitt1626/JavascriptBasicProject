const input = document.querySelector(".number");
const check = document.querySelector(".button");
const result = document.querySelector(".display");


check.addEventListener("click" , function(){
    const value = parseInt(input.value);
    if(value){
          if(value <= 1) {
                result.innerText = "😒😒😒 Not a prime number";
          }
           else {
                let isPrime = true;
                console.log(Math.sqrt(value));
                for(let i = 2; i <= Math.sqrt(value); i++) {
                     if(value % i == 0) {
                           isPrime = false;
                           break; 
                     }
                }
                if(isPrime) {
                      result.innerText = "❤️❤️ is prime"
                }
                else {
                    result.innerText = "😒😒😒 not Prime";
                }
           }
    }
    else {
         result.innerText = "🥲🥲 kindly enter number";
    }
})


