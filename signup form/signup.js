const signbtn = document.querySelector(".signbtn > button");
console.log(signbtn);
const display= document.querySelector(".main-con");
const form = document.querySelector("form");
const formsignbtn = document.querySelector("#sigbtn");
const pass = document.querySelector("#pass");
const reppass = document.querySelector("#reppass");
signbtn.addEventListener("click" , function(){
    display.classList.toggle("mainn");
    console.log(  display.classList);
})
form.addEventListener("submit" , function(e){
    e.preventDefault();
    const passval = pass.value ;
    const repval = reppass.value ;
    if(passval === repval){
        alert("sign up successfull");
         display.classList.remove("mainn");
        
    }
    else{
        alert("password not match write correct pass");
        form.reset(); 
    }
    

})
