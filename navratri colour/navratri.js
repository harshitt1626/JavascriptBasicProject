// const Red = document.querySelector("#red");
// const White = document.querySelector("#white");
// const Royal = document.querySelector("#royal_blue");
// const Yellow = document.querySelector("#yellow");
// const Green = document.querySelector("#green");
// const Grey = document.querySelector("#grey");
// const Orange = document.querySelector("#orange");
// const Peacock = document.querySelector("#peacock_green");
// const Pink = document.querySelector("#pink");
// const Body = document.querySelector("body");
const buttons = document.querySelectorAll("button");


// let allcolour ;
// .addEventListener("click", function(e){
//     let allcolour = e.currentTarget.textContent.tolowerCase();
//     body.style.backgroundColor = allcolour;
// })

// arrow is a function =>  , instead of writting this we also write buttons.forEach(function(button, index){

buttons.forEach((button, index) => {
     button.addEventListener("click", function(e) {    
          let color = e.currentTarget.getAttribute("id"); //id se select kiya hai element ko aur id me red hai toh red colour lega maine peacock green daala tha toh woh color hai nhi isliye if statemnt lagaya...
          if(color === "royal_blue") {            // getattribute("id") ye likhne se id target ho raha h , woh bhi id ka naam target ho raha hai jaise red id ka naam hai toh red color acces hua , css me jo #red ke under backgroundcolor likha hu uska value nhi leta hai aur woh likhne ka meaning aur sense nhi hai kuki woh id ke naam ko target kiya..

                color = "blue";
          }
         else if (color==="peacock_green"){
            color="green";
         }
      
          document.querySelector("body").style.backgroundColor = color;
     })
})
