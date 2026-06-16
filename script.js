// =======================
// DARK MODE
// =======================

const darkBtn = document.getElementById("darkBtn");

darkBtn.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){

        darkBtn.innerHTML="☀️";

    }

    else{

        darkBtn.innerHTML="🌙";

    }

});



// =======================
// HAMBURGER MENU
// =======================

const hamburger=document.querySelector(".hamburger");

const navLinks=document.querySelector(".nav-links");

hamburger.addEventListener("click",()=>{

    navLinks.classList.toggle("active");

});



// CLOSE MENU AFTER CLICKING

document.querySelectorAll(".nav-links a")

.forEach(link=>{

link.addEventListener("click",()=>{

navLinks.classList.remove("active");

})

});




// =======================
// ACTIVE NAVBAR SECTION
// =======================

const sections=document.querySelectorAll("section");

const links=document.querySelectorAll(".nav-links a");


window.addEventListener("scroll",()=>{


let current="";


sections.forEach(section=>{

const sectionTop=

section.offsetTop-200;


const sectionHeight=

section.clientHeight;


if(pageYOffset>=sectionTop){

current=section.getAttribute("id");

}

});


links.forEach(link=>{

link.classList.remove("active");



if(

link.getAttribute("href")

===

"#"+current

){

link.classList.add("active");

}

});


});




// =======================
// SCROLL REVEAL ANIMATION
// =======================

const observer=

new IntersectionObserver(

(entries)=>{


entries.forEach(entry=>{


if(entry.isIntersecting){

entry.target.classList.add("show");

}

});


},

{

threshold:0.15

}

);


sections.forEach(sec=>{

sec.classList.add("hidden");

observer.observe(sec);

});




// =======================
// COUNTER ANIMATION
// =======================

const counters=

document.querySelectorAll(".counter");


const speed=50;


const startCounter=()=>{


counters.forEach(counter=>{


const target=

+counter.getAttribute(

"data-target"

);


const update=()=>{


const count=

+counter.innerText;


const increment=

Math.ceil(target/speed);


if(count<target){


counter.innerText=

count+increment;


setTimeout(

update,

40

);


}

else{


counter.innerText=

target+"+";


}


}


update();


});


}


let started=false;


window.addEventListener(

"scroll",

()=>{


const impact=

document.getElementById(

"impact"

);


const top=

impact.getBoundingClientRect()

.top;


if(

top<window.innerHeight

&&

!started

){


started=true;

startCounter();

}


}

);




// =======================
// VOLUNTEER FORM
// =======================

const form=

document.getElementById(

"volForm"

);


const message=

document.getElementById(

"message"

);


form.addEventListener(

"submit",

function(e){


e.preventDefault();


message.innerHTML=

"🎉 Thank you for showing interest in volunteering with NayePankh Foundation!";


message.style.opacity="0";


setTimeout(()=>{

message.style.opacity="1";

},100);


form.reset();


}

);




// =======================
// NAVBAR BACKGROUND CHANGE
// ON SCROLL
// =======================

window.addEventListener(

"scroll",

()=>{


const nav=

document.querySelector("nav");


if(window.scrollY>80){


nav.style.padding=

"14px 8%";


nav.style.boxShadow=

"0 8px 25px rgba(0,0,0,0.1)";


}

else{


nav.style.padding=

"18px 8%";


nav.style.boxShadow=

"0 4px 20px rgba(0,0,0,0.08)";


}


}

);