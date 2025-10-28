const displayContain= document.querySelector(".modalContain-container");
const displaybtn = document.querySelector(".modalbtn");
const crossbtn = document.querySelector(".cross");

displaybtn.addEventListener("click" , function(){
    displayContain.style.display ="flex";
})
crossbtn.addEventListener("click" , function(){  
      displayContain.style.display ="none";
})
