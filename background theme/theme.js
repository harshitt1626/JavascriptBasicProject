const sliders = document.querySelectorAll(".slider");
console.log(sliders);
const prevbtn = document.querySelector(".lessthan");
const nextbtn = document.querySelector(".greaterthan");
console.log(prevbtn);
console.log(nextbtn);
const dots = document.querySelectorAll(".activecircle");
console.log(dots);

let slideIndex=1;
showslide(slideIndex);
prevbtn.addEventListener("click" , function(){
   plusbar(-1);

})
nextbtn.addEventListener("click", function(){
    plusbar(1);

})
function currentSlide(n) {
  showslide(slideIndex = n);
}
dots.forEach((dotsbtn , index)=>{
    dotsbtn.addEventListener("click", function(){
        showslide(slideIndex = index + 1);   
    })

})

function plusbar(n){
    showslide(slideIndex += n);
}

function showslide(n){
    
    console.log(sliders.length);
    if(n > sliders.length){
        slideIndex=1;
    }
    if(n < 1){
        slideIndex= sliders.length ;
    }
    for(let i =0; i < sliders.length ; i++){
        sliders[i].style.display ="none";
    }
    for(let i =0; i < dots.length ; i++){
        dots[i].style.backgroundColor ="";
    }

    sliders[slideIndex-1].style.display="block";
    dots[slideIndex-1].style.backgroundColor ="black";
    
}

