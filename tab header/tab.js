// const button = document.querySelectorAll("button");
// const container = document.querySelector(".con");
// const display = document.querySelector("h1");
// const secdisplay = document.querySelector("#secdisplay");
// let color;
// button.forEach((btn , index) =>{
//     btn.addEventListener("mouseover" ,function(e){
//       let color =  e.currentTarget.getAttribute("id");
//         container.style.backgroundColor = color;
//         secdisplay.innerText = "I am Software Engineer";
//            btn.style.backgroundColor = color;
//     })
//     //  btn.addEventListener("mouseover", (e) => {  // when we hover on nav bar then its color chnage..
//     //      let color =  e.currentTarget.getAttribute("id");
//     //      btn.style.backgroundColor = color;

//     // }) 
//     btn.addEventListener("mouseout", (e) => {  // when we hover on another nav then first nav color change to its default color...
//     btn.style.backgroundColor = "";  // back to white (default)
// });
       

// })
 
const buttons = document.querySelectorAll("button");
const divs = document.querySelectorAll(".con > div");

buttons.forEach((btn) => {
       btn.addEventListener("click", function () {
             console.log(this.dataset);
             tabHandler(this.dataset.id, this.dataset.color, this);
       })
})



 function tabHandler(id , color ,elm ){
      
      for(let i = 0;  i < buttons.length; i++) {
           buttons[i].style.backgroundColor = "";
       }
       
     for(let i = 0; i < divs.length; i++ ) {
           divs[i].style.display = "none";

     }

     getElement(id).style.display = "block";    
      elm.style.backgroundColor = color;

 }

 function getElement(id) {
     console.log(document.getElementById(id));
     return document.getElementById(id);
 }






  


