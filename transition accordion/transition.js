const buttons = document.querySelectorAll("button");

buttons.forEach((btn) => {
       btn.addEventListener("click", function(e) {
           this.classList.toggle("active");
            const panel =  this.nextElementSibling;
            if(panel.style.maxHeight) {
                  panel.style.maxHeight = null;  
            }  
             else {
                  panel.style.maxHeight = panel.scrollHeight + "px";  // scrooll height return actual width of content and px means pixel value
             }
            
       })
})