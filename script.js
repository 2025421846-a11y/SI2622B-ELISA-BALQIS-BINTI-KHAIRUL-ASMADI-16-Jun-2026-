window.addEventListener('DOMContentLoaded', () => {
    const toast = document.getElementById('welcomeToast');
    if (toast) {
        setTimeout(() => { toast.classList.add('show'); }, 500);
        setTimeout(() => { toast.classList.remove('show'); }, 4000);
    }
});


const words = ["Information Systems Student", "Data Analyst Enthusiast", "Web Developer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typingTextEl = document.getElementById("typing-text");

function type() {
    if (!typingTextEl) return;
    const currentWord = words[wordIndex];

    if (isDeleting) {
        typingTextEl.textContent = currentWord.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typingTextEl.textContent = currentWord.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 50 : 100;

    if (!isDeleting && charIndex === currentWord.length) {
        typeSpeed = 1500;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500;
    }

    setTimeout(type, typeSpeed);
}

if (typingTextEl) {
    setTimeout(type, 1000);
}


let slideIndex = 0;
function showSlides() {
    let i;
    let slides = document.getElementsByClassName("mySlides");
    if (slides.length === 0) return;
    for (i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    slides[slideIndex - 1].style.display = "block";
    setTimeout(showSlides, 3000);
}

showSlides();


const inspirations = [
    "Turning coffee into clean code and errors into lessons. Giving up is not in my syntax.",
    "The beautiful thing about learning is that no one can take it away from you.",
    "Great things are done by a series of small things brought together.",
    "Code is like humor. When you have to explain it, it’s bad."
];

function refreshInspiration() {
    const textEl = document.getElementById("inspiration-text");
    if (textEl) {
        textEl.style.opacity = 0;
        setTimeout(() => {
            const random = inspirations[Math.floor(Math.random() * inspirations.length)];
            textEl.textContent = random;
            textEl.style.opacity = 1;
        }, 300);
    }
}