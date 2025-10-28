const input = document.querySelector(".num");
const check = document.querySelector(".button");
const result = document.querySelector(".result")

console.log(check);


check.addEventListener("click" , function(){
      const value = parseInt(input.value);
      if(value) {
           if(value % 2 == 0) {
         result.innerText = "😁 is Even number";
        }
         else {
           result.innerText = "😢 not a even number"
        }
      }
      else {
           alert("Kindly enter the number");
      }
})
