const secfirst = document.querySelector(".sec-1");
const secsecond = document.querySelector(".sec-2");
const secthird = document.querySelector(".sec-3");
const headings = document.querySelectorAll("h2"); // returns a node list is type array
const para = document.querySelectorAll("p");

// for(let i = 0; i < headings.length; i++ ) {
//      console.log(headings[i]);
// }

headings.forEach((heading, index) => {
      heading.addEventListener("click", function () {
         const parent = this.parentElement;
        //  console.log(this.parentElement.classList);
          parent.classList.toggle("animation");
      })
})