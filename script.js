console.log("JS WORKING");


// =========================
// Mobile Navbar
// =========================

const hamburger =
    document.querySelector(".hamburger");

const navLinks =
    document.querySelector(".nav-links");

if(hamburger && navLinks){

    hamburger.addEventListener("click", () => {

        navLinks.classList.toggle("active");

    });

}


// =========================
// Auto Hide Success Message
// =========================

window.addEventListener("load", () => {

    const successMessage =
        document.getElementById("successMessage");

    if(successMessage){

        console.log("MESSAGE FOUND");

        setTimeout(() => {

            successMessage.style.transition =
                "opacity 0.5s ease, transform 0.5s ease";

            successMessage.style.opacity = "0";

            successMessage.style.transform =
                "translateY(-20px)";

        },3000);

    }

});


// =========================
// Typing Animation
// =========================

const textArray = [
    "Web Developer",
    "Graphic Designer",
    "Digital Marketer",
    "Business Professional"
];

let textIndex = 0;
let charIndex = 0;

const typingText =
    document.querySelector(".typing-text");

if(typingText){

    function typeEffect(){

        if(charIndex < textArray[textIndex].length){

            typingText.textContent +=
                textArray[textIndex].charAt(charIndex);

            charIndex++;

            setTimeout(typeEffect,100);

        }
        else{

            setTimeout(eraseEffect,1500);

        }

    }

    function eraseEffect(){

        if(charIndex > 0){

            typingText.textContent =
                textArray[textIndex].substring(0,charIndex-1);

            charIndex--;

            setTimeout(eraseEffect,50);

        }
        else{

            textIndex++;

            if(textIndex >= textArray.length){

                textIndex = 0;

            }

            setTimeout(typeEffect,300);

        }

    }

    typeEffect();

}


// =========================
// Scroll Reveal
// =========================

const reveals =
    document.querySelectorAll(".fade-in");

function revealElements(){

    reveals.forEach((element) => {

        const windowHeight =
            window.innerHeight;

        const revealTop =
            element.getBoundingClientRect().top;

        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("active");

        }

    });

}

window.addEventListener("scroll", revealElements);


// =========================
// Sticky Navbar Shadow
// =========================

window.addEventListener("scroll", () => {

    const navbar =
        document.querySelector(".navbar");

    if(navbar){

        navbar.classList.toggle(
            "sticky",
            window.scrollY > 50
        );

    }

});


// =========================
// Back To Top Button
// =========================

const topBtn =
    document.getElementById("topBtn");

if(topBtn){

    window.addEventListener("scroll", () => {

        if(window.scrollY > 300){

            topBtn.style.display = "block";

        }
        else{

            topBtn.style.display = "none";

        }

    });

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top:0,
            behavior:"smooth"
        });

    });

}


// =========================
// Theme Toggle
// =========================

const themeToggle =
    document.querySelector(".theme-toggle");

const themeIcon =
    document.getElementById("theme-icon");

if(themeToggle && themeIcon){

    themeToggle.addEventListener("click", () => {

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){

            localStorage.setItem("theme","light");

            themeIcon.textContent = "☀️";

        }
        else{

            localStorage.setItem("theme","dark");

            themeIcon.textContent = "🌙";

        }

    });

    window.addEventListener("load", () => {

        const savedTheme =
            localStorage.getItem("theme");

        if(savedTheme === "light"){

            document.body.classList.add("light-mode");

            themeIcon.textContent = "☀️";

        }

    });

}


// =========================
// Project Filtering
// =========================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projectCards =
    document.querySelectorAll(".project-card");

if(filterButtons.length > 0 && projectCards.length > 0){

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            filterButtons.forEach((btn) => {

                btn.classList.remove("active");

            });

            button.classList.add("active");

            const filterValue =
                button.getAttribute("data-filter");

            projectCards.forEach((card) => {

                if(
                    filterValue === "all" ||
                    card.getAttribute("data-category") === filterValue
                ){

                    card.style.display = "block";

                    setTimeout(() => {

                        card.style.opacity = "1";

                        card.style.transform = "scale(1)";

                    },100);

                }
                else{

                    card.style.opacity = "0";

                    card.style.transform = "scale(0.8)";

                    setTimeout(() => {

                        card.style.display = "none";

                    },300);

                }

            });

        });

    });

}