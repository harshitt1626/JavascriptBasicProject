const loginbtn=document.querySelector(".logincon > button");
console.log(loginbtn);
const maincon = document.querySelector(".main-con");
const crossbtn = document.querySelector(".fa-solid");
const form = document.querySelector("form");

loginbtn.addEventListener("click",function(){
    maincon.classList.toggle("mainn");
   console.log( maincon.classList);
   
})
crossbtn.addEventListener("click",function(){
    maincon.classList.remove("mainn");
})