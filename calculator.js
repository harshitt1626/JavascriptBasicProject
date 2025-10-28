const input_1 = document.querySelector("#num1");
const input_2 = document.querySelector("#num2");

const addBtn = document.querySelector("#add");
const subBtn = document.querySelector("#sub");
const mulBtn = document.querySelector("#mul");
const divBtn = document.querySelector("#div");
const moduBtn = document.querySelector("#modu");
const result = document.querySelector(".result");

// event  // parseInt is use to convert string value into num or int..
//  add function 
addBtn.addEventListener("click", function () {
      const value1 = parseInt(input_1.value);
      const value2 = parseInt(input_2.value);
      result.innerText = value1 +  value2;
})
// sub function
subBtn.addEventListener("click", function(){
     const value1 = parseInt(input_1.value);
      const value2 = parseInt(input_2.value);
      result.innerText = value1 - value2;
})
//mul function
mulBtn.addEventListener("click" , function(){
    const value1 = parseInt(input_1.value);
    const value2 = parseInt(input_2.value);
    result.innerText = value1 * value2;
})
// div function
divBtn.addEventListener("click", function(){
     const value1 = parseInt(input_1.value);
      const value2 = parseInt(input_2.value);
      result.innerText = value1 /  value2;
})
// modulo function
moduBtn.addEventListener("click", function(){
     const value1 = parseInt(input_1.value);
      const value2 = parseInt(input_2.value);
      result.innerText = value1 %  value2;
})