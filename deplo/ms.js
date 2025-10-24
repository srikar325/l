let bottombar = document.querySelector(".bottombar");

bottombar.addEventListener("click", () => {
  console.log("clicked");
  window.scrollTo({
    top: 0,
    left: 0,
    behavior: "smooth"
  });
});
let wrong=document.querySelector(".wrong");
let content=document.querySelector(".contentnav");
let ham=document.querySelector(".ham");
ham.addEventListener("click",()=>{
  content.style.right="0px";
  
})
wrong.addEventListener("click",()=>{
  content.style.right="-400px"
})