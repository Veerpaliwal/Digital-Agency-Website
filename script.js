const text = "Create Modern Websites";
let index = 0;

function typeEffect(){

  document.getElementById("typing").innerHTML += text.charAt(index);

  index++;

  if(index < text.length){
    setTimeout(typeEffect,100);
  }

}

typeEffect();

function toggleMenu(){

  document.getElementById("menu").classList.toggle("active");

}
function darkMode(){

  document.body.classList.toggle("dark");

}

const cards = document.querySelectorAll(".card");

window.addEventListener("scroll", () => {

  cards.forEach((card) => {

    const cardTop = card.getBoundingClientRect().top;

    if(cardTop < window.innerHeight - 100){
      card.classList.add("show");
    }

  });

});

function sendMessage(event){

  event.preventDefault();

  let name =
  document.getElementById("name").value;

  let email =
  document.getElementById("email").value;

  let message =
  document.getElementById("message").value;

  if(name === "" || email === "" || message === ""){

    alert("Please fill all fields ❌");

  }else{

    alert("Message Sent Successfully ✅");

  }

}

const images = [

  "https://images.unsplash.com/photo-1498050108023-c5249f4df085",

  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",

  "https://images.unsplash.com/photo-1504384308090-c894fdcc538d",

  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",

  "https://images.unsplash.com/photo-1519389950473-47ba0277781c",

  "https://images.unsplash.com/photo-1552664730-d307ca884978"

];

let current = 0;

function changeSlide(){

  current++;

  if(current >= images.length){
    current = 0;
  }

  document.getElementById("slideImage").src =
  images[current];

}

/* 1 second */

setInterval(changeSlide, 2000);

const counters =
document.querySelectorAll(".counter");

counters.forEach((counter) => {

  counter.innerText = "0";

  const updateCounter = () => {

    const target =
    +counter.getAttribute("data-target");

    const count =
    +counter.innerText;

    const increment = target / 100;

    if(count < target){

      counter.innerText =
      Math.ceil(count + increment);

      setTimeout(updateCounter,20);

    }else{

      counter.innerText = target;

    }

  };

  updateCounter();

});

function toggleFaq(element){

  const answer =
  element.nextElementSibling;

  if(answer.style.maxHeight){

    answer.style.maxHeight = null;

  }else{

    answer.style.maxHeight =
    answer.scrollHeight + "px";

  }

}

window.addEventListener("load", () => {

  document.getElementById("loader").style.display =
  "none";

});

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 300){

    topBtn.style.display = "block";

  }else{

    topBtn.style.display = "none";

  }

});

function topFunction(){

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}

const cursor =
document.querySelector(".cursor");

document.addEventListener("mousemove",(e)=>{

  cursor.style.left = e.clientX + "px";

  cursor.style.top = e.clientY + "px";

});