// const firstname = document.querySelector("#firstnav");
// const secname = document.querySelector("#secnav");
// const thirdname = document.querySelector("#thirdnav");
// const firstinfo = document.querySelector("#firstinfo");
// const secinfo = document.querySelector("#secinfo");
// const thirdinfo = document.querySelector("#thirdinfo");

// firstname.addEventListener("click" , function(){
//     firstinfo.style.display = "block";
//      thirdinfo.style.display = "none";
//      secinfo.style.display = "none";
// })
// secname.addEventListener("click" , function(){
//     secinfo.style.display = "block";
//       firstinfo.style.display = "none";
//        thirdinfo.style.display = "none";

// })
// thirdname.addEventListener("click" , function(){
//     thirdinfo.style.display = "block";
//      secinfo.style.display = "none";
//       firstinfo.style.display = "none";
// })

const tabButtons = [...document.querySelectorAll("div button")];
console.log(tabButtons);
for(let btn of tabButtons) {
       btn.addEventListener("click", function() {
            getElement(this.dataset.id); // function call // argument
       })
}
function getElement (id) {
    const elm = document.getElementById(id);
    display(elm); // this function call 
}
// function declaration
 // parameter// formal argument

 function display (elm) {
    // id local variable 
   if(hasPreviousElement(elm)) {
         const isActive =  elm.previousElementSibling.style.display === "block" ? true: false;
         if(isActive) {
             elm.previousElementSibling.style.display = "none"; 
         }
   }
   if(hasNextElement(elm)){
       const isActive = elm.nextElementSibling.style.display === "block" ? true: false;
      if(isActive) {
           elm.nextElementSibling.style.display = "none";
      } 
   }
   elm.style.display = "block";
}

function hasPreviousElement(elm) {
     return elm.previousElementSibling;
}
function hasNextElement(elm) {
     return elm.nextElementSibling;
}


