const togglebtn = document.querySelector(".nav-toggle");
const  slidercon = document.querySelector(".slider-container");
const crossbtn = document.querySelector(".cross");


togglebtn.addEventListener("click" , function(e){
   const sibling = this.nextElementSibling;
   sibling.classList.toggle("display");
})
crossbtn.addEventListener("click",function(){
   const sliderclass = document.querySelector(".slider-container");
   sliderclass.classList.toggle("display");


})