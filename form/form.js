const form = document.querySelector("form");

// // 
// alert("chal gaya");
// form.addEventListener("submit", function(e) {
//      e.preventDefault();
//      console.log(e.value);
// })

const btn = document.querySelector("button");

// btn.addEventListener("click", function (e) {
//         e.preventDefault();
//         const {name, pass, email} = e.target;
//        console.log(name, pass, email);
// })
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const { user, pass, email } = e.target.elements;
  const value  = {
    name: user.value,
    pass: pass.value,
    email: email.value
  };
   const {name, password, em} = value;
   if(name) {
         if(password) {
             if(em) {
                 alert("submittion successull");
             }
         }
    }


});