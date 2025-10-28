const input = document.querySelector("#input");
console.log(input);
const body = document.querySelector("body");
let colour;

const colorRegex = /^(red|blue|green|black|white|gray|grey|yellow|orange|pink|purple|brown|cyan|magenta)$/i;


input.addEventListener("change",function(e){      
   if(colorRegex.test(e.target.value)) {
        body.style.backgroundColor = e.target.value;
       
   }
    else {
           alert("Enter the valid color");
    }
})

    // input.onchange = function () {
    //     console.log("fdhjfhdkjfhjdfhjh");
    // }