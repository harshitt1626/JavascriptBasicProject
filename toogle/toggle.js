const mainubar = document.querySelector(".menu_bar");
console.log(mainubar);

mainubar.addEventListener("click" , function(){
    this.classList.toggle("animation");
    console.log(this.classList);
})