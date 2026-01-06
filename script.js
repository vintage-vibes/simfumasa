


const container = document.querySelector(".service-container");
const cardWidth = document.querySelector('.Room-card').offsetWidth + 80 ;
const closeIcon = document.querySelector('.close-icon');
const navbar = document.querySelector('.navbar');





document.querySelector(".right-arrow").addEventListener('click',()=>{
    container.scrollBy({left: cardWidth , behavior:"smooth"})
})

document.querySelector(".left-arrow").addEventListener('click',()=>{
   if(container.scrollLeft > 0){
    container.scrollBy({left: -cardWidth , behavior:"smooth"})
   }
})

//closeIcon.addEventListener("click", ()=>{
    navbar.classList.toggle('active');
//})

closeIcon.addEventListener('click',()=>{
    navbar.classList.toggle("active");
    closeIcon.classList.toggle('active');
    
});