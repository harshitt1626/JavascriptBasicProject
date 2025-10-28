const mainubar = document.querySelector(".mainu_bar");

mainubar.addEventListener("click" , function(){
      this.classList.toggle("change");  // this keyword return contex , contex is always connect with function and in this the contex is mainubar.. and classlist return all class present in mainubar and toggle is use to attached or remove class ..
})