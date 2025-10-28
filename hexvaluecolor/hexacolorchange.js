const hexValues = ["0", '1', '2', '3', '4', '5', '6', '7', '8', '9', 'A', 'B', 'C', 'D', 'E', 'F'];

const button = document.querySelector("button");


button.addEventListener("click", function () {
        
       let hexColor =  "#"; 
       for(let i = 0; i < 6; i++) {          
             hexColor += hexValues[generateRandom()];     // hexcolor ke pass # store hai  generateRandomcall hua fir woh hume random value dega jaise example: 15 diya toh fir woh 15 fir jaayega hexavalue[idhar 15 aayega toh 15 ka value F hai toh woh store hoga fir loop second time run hoga aise karke 6 baar loop run hoga toh six value ke combination se ek color banega .. ex:#f01a2b]
        }
            document.body.style.backgroundColor = hexColor;

})


function generateRandom() {
      return Math.floor(Math.random() * hexValues.length);
}