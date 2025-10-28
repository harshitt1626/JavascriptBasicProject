const button = document.querySelector("button");
const colors =["red","yellow","green","pink" , "brown" ,"orange"];
const display = document.querySelector("body");

button.addEventListener("click", function(){
       const randomNumber = generateRandomNumber();
       const color = colors[randomNumber];
       display.style.backgroundColor = color;
})


function generateRandomNumber () {
      return Math.floor(Math.random() * colors.length);
}