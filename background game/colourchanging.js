const Red = document.querySelector("#red");
const Yellow = document.querySelector("#yellow");
const Green = document.querySelector("#green");
const Brown = document.querySelector("#brown");
const White = document.querySelector("#white");
const Black = document.querySelector("#black");
const Pink = document.querySelector("#pink");
const Orange = document.querySelector("#orange");
const Grey = document.querySelector("#grey");
const body = document.querySelector("body");
console.log(body);
let colour;
Red.addEventListener("click" , function(e){
    let colour = e.currentTarget.textContent.toLowerCase();  // e contain all property under red and current target is use the target the content like in this red colour and to lowercase is use for to convert text into lowercase because in css bacgroundcolour is written in small letter...
    body.style.backgroundColor = colour; // instead of writing colour we also write red ..
 }
)
blue.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
green.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
yellow.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
brown.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
white.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
pink.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
orange.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
grey.addEventListener("click", function(e){
    let colour = e.currentTarget.textContent.toLowerCase();
    body.style.backgroundColor = colour;
})
