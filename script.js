// DARK / LIGHT TOGGLE
const body = document.getElementById("body");
const btn = document.getElementById("themeBtn");

btn.addEventListener("click", () => {
    body.classList.toggle("light");
    btn.style.boxShadow = body.classList.contains("light") ? '0 0 20px var(--c5)' : '0 0 20px var(--c1)';
    setTimeout(()=>{ btn.style.boxShadow=''; },500);
    btn.textContent = body.classList.contains("light") ? "Dark Mode" : "Light Mode";
});

// SMOOTH SCROLL, ACTIVE LINK, FADE-IN, HEADER HIDE
const sections = document.querySelectorAll(".section");
const navLinks = document.querySelectorAll(".nav-link");
const header = document.querySelector('header');
let lastScrollTop = 0;

window.addEventListener("scroll", () => {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    // Hide header on scroll down
    if(scrollTop > lastScrollTop && scrollTop > 100){
        header.style.top = "-100px"; // hide
    } else {
        header.style.top = "0"; // show
    }
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;

    // Active nav link
    let current = "";
    sections.forEach(section => {
        const sectionTop = section.offsetTop - 140;
        if(window.pageYOffset >= sectionTop){
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active");
        if(link.getAttribute("href") === "#" + current){
            link.classList.add("active");
        }
    });

    // Fade-in sections
    sections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if(sectionTop < window.innerHeight - 80){
            section.classList.add("show");
        }
    });
});

// TYPING ANIMATION IN ABOUT
const textArray = [" Web Developer.", " Designer.", " Freelancer.", " Trainer."];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

function type(){
    if(count === textArray.length) count =0;
    currentText=textArray[count];
    letter=currentText.slice(0,++index);
    document.getElementById("typing").textContent=letter;
    if(letter.length===currentText.length){
        count++;
        index=0;
        setTimeout(type,1000);
    }else{
        setTimeout(type,150);
    }
}
type();

// HEADER MULTILINGUAL PORTFOLIO ANIMATION
const headerText = document.getElementById("portfolio-text");
const words = ["My Portfolio","میرا پورٹ فولیو","پرتفوی من","Mon Portfolio","Mein Portfolio"];
let hIndex =0;
let hLetter=0;
let currentWord="";

function headerType(){
    if(hIndex===words.length) hIndex=0;
    currentWord = words[hIndex];
    headerText.textContent = currentWord.slice(0,++hLetter);
    if(hLetter===currentWord.length){
        hIndex++;
        hLetter=0;
        setTimeout(headerType,1200);
    } else{
        setTimeout(headerType,200);
    }
}
headerType();
