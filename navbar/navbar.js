const togglebtn = document.querySelector(".nav-toggle");
const pagenames = document.querySelector(".pagenames");

togglebtn.addEventListener("click", function(e){
    this.classList.toggle("animation");
   
            if(pagenames.style.maxHeight) {
                  pagenames.style.maxHeight = null;  
                   pagenames.classList.remove("contain");

            }  
             else {
                  pagenames.style.maxHeight = pagenames.scrollHeight + "px";  // scrooll height return actual width of content and px means pixel value
                   pagenames.classList.add("contain");
                  }

})