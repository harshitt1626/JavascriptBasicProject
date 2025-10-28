const input = document.querySelector(".num");
const check = document.querySelector(".button");
const result = document.querySelector(".result");

check.addEventListener("click", function(){
    const marks = parseInt(input.value);
    if(marks){

          if( marks >= 90 && marks <= 100) {
               result.innerText = "❤️❤️❤️Grade A+"
          } 
           else if (marks >=70 && marks <= 89) {
                result.innerText = "🤩🤩🤩Grade A";
           }    
            else if (marks >=50 && marks <= 69) {
                result.innerText = "🥹🥹🥹Grade B"
            } 
             else if (marks >=35 && marks <= 49) {
                   result.innerText = "😊😊😊😊Grade C"
             }
             else {
                result.innerText = "😉😉😉fail"

             }
             // 100439217437
    }
    else{
        alert("Kindly enter the number");
    }
})

