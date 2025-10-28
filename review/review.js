let reviewIndex = 0;
let review ;
let randomNumber;
const reviews = [
    {
    profileUrl: "./image.png",
    name:"Harshit" ,
    designation:"Web Developer" ,
    discription :"I am a software developer currently learning js and building a review profile web for user"
}, {
    profileUrl: "https://t3.ftcdn.net/jpg/02/99/04/20/360_F_299042079_vGBD7wIlSeNl7vOevWHiL93G4koMM967.jpg" ,
    name: "Rohit" ,
    designation : "Web designer",
    discription:"Helvetica artisan kinfolk thundercats lumbersexual blue bottle. Disrupt glossier gastropub deep v vice franzen hell of brooklyn twee enamel pin fashion axe.photo booth jean shorts artisan narwhal."
},{
    profileUrl:"https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg" ,
    name : "Rajesh" ,
    designation :"Mern Developer",
    discription:" hello currently i am doing part time job in It company for learning or adapt lots of thing to improve my skill and i am also a teacher"
}, 
{
    profileUrl:"https://t3.ftcdn.net/jpg/02/43/12/34/360_F_243123463_zTooub557xEWABDLk0jJklDyLSGl2jrr.jpg" ,
    name :"Amit" ,
    designation :"the boss" ,
    discription:"Edison bulb put a bird on it humblebrag, marfa pok pok heirloom fashion axe cray stumptown venmo actually seitan. VHS farm-to-table schlitz, edison bulb pop-up 3 wolf moon tote bag street art shabby chic."

}]

const profileUrl = document.querySelector(".profile");
const name = document.querySelector(".name");
const designation = document.querySelector(".designation");
const description = document.querySelector(".description");
const prevbtn = document.querySelector(".prevBtn");
const nextbtn = document.querySelector(".nextBtn");
const surprisebtn = document.querySelector(".surpriseBtn");



window.addEventListener("DOMContentLoaded", function () {
      review = reviews[reviewIndex];
     populateHTMLElements(review); 
})


function populateHTMLElements (review) {
     profileUrl.src = review.profileUrl;
     name.textContent = review.name;
     designation.textContent = review.designation;
     description.textContent = review.discription;
}
  
prevbtn.addEventListener("click" , function(){
    console.log("before decrease", reviewIndex);
    reviewIndex--;
    console.log("decrease", reviewIndex);
    if(reviewIndex < 0){
        reviewIndex= 3;
    }
    review = reviews[reviewIndex];
    populateHTMLElements(review); 
})
nextbtn.addEventListener("click" , function(){
    console.log("before increase", reviewIndex)
    reviewIndex++;
    if(reviewIndex > reviews.length-1){
        reviewIndex= 0;
   }
    console.log("after increase", reviewIndex);
    review = reviews[reviewIndex];
    populateHTMLElements(review); 
  
})
surprisebtn.addEventListener("click" , function(){
     reviewIndex = surprise();
     console.log(reviewIndex);
     review = reviews[reviewIndex];
     populateHTMLElements(review);
     console.log(reviews.length);

})

function surprise(){
    return Math.floor(Math.random() * reviews.length);
}


