const head_img = document.querySelector(".head");
const tails_img = document.querySelector(".tails");
const tails = document.querySelector("#head");
const head = document.querySelector("#tails");
let btn = document.querySelector("button");

let angle = 0;

btn.addEventListener("click", () => {
  
  let isHead = Math.random() < 0.5;

  
  angle += 720; 

  if (isHead) {
    angle += 0; 
  } else {
    angle += 180; 
  }

  // Apply rotation
  head_img.style.transform = `rotateY(${angle}deg)`;
  tails_img.style.transform = `rotateY(${angle}deg)`;

  // Show result after animation ends
  setTimeout(() => {
    if (isHead) {
      head_img.style.display = "block";
      head.style.display = "none";
      tails_img.style.display = "none";
      tails.style.display = "block";
    } else {
      head_img.style.display = "none";
      head.style.display = "block";
      tails_img.style.display = "block";
      tails.style.display = "none";
    }
  }, 1000); 
});
