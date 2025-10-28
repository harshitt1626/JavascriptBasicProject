const btns = document.querySelectorAll("button");

   const show = document.querySelectorAll(".separatecon");

   
   btns.forEach((button)=>{
    button.addEventListener("click",function(){

     const parent = button.parentElement;

    
    const content = parent.parentElement;
    console.log(content);

   
    content.classList.toggle("display");
 
    })
  
})

  
