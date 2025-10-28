const decreasebtn = document.querySelector("#reducebtn");
const resetbtn = document.querySelector("#resetbtn");
const increbtn = document.querySelector("#increbtn");

const display =document.querySelector(".display");
let har = 0;
increbtn.addEventListener("click" , function(){
    har++;
    display.style.color ="green";
     displayHandler();
    
})
decreasebtn.addEventListener("click" , function(){
    
      har--;   
     display.style.color ="red";
     displayHandler();
    })
resetbtn.addEventListener("click" , function(){
     har=0;
     display.style.color ="blue";
     displayHandler();

    
})
function displayHandler(){
    display.innerText= har;
}