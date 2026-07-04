// =========================
// TYPING ANIMATION (Removed)
// =========================
// =========================
// PARTICLES (Removed)
// =========================
// =========================
// NAVBAR SCROLL EFFECT
// =========================

const navbar =
document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

  if(window.scrollY > 50){

    navbar.style.boxShadow =
    "0 10px 30px rgba(0,0,0,0.4)";

  }else{

    navbar.style.boxShadow =
    "none";
  }

});

// =========================
// GSAP ANIMATIONS
// =========================

gsap.registerPlugin(ScrollTrigger);

// 1. Hero Section Initial Load Animation
const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

// Stagger the hero left elements
tl.fromTo(".hero-left > *", 
  { y: 50, opacity: 0 },
  { y: 0, opacity: 1, duration: 1, stagger: 0.15 },
  "+=0.2" // slight delay on load
);

// Pop in the hero right image
tl.fromTo(".hero-right",
  { scale: 0.8, opacity: 0 },
  { scale: 1, opacity: 1, duration: 1.2, ease: "back.out(1.5)" },
  "-=1"
);

// 2. Scroll Trigger Animations for all other sections
// We will grab anything with the class .reveal 
// (which no longer hides them via CSS, so GSAP will set their initial state)
const revealElements = document.querySelectorAll(".reveal:not(.hero-left):not(.hero-right)");

revealElements.forEach(el => {
  gsap.fromTo(el, 
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 85%", // when the top of the element hits 85% of the viewport height
        toggleActions: "play none none reverse" // play on enter, reverse on scroll up
      }
    }
  );
});

// 3. Staggered Bento Cards Animation
const bentoSections = document.querySelectorAll(".bento-grid, .projects-grid");
bentoSections.forEach(grid => {
  const cards = grid.querySelectorAll(".bento-card, .project-card");
  gsap.fromTo(cards, 
    { y: 50, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: 0.1,
      ease: "back.out(1.2)",
      scrollTrigger: {
        trigger: grid,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    }
  );
});

// =========================
// CUSTOM CURSOR
// =========================
const cursor = document.querySelector(".custom-cursor");
const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {
  if(cursor && cursorGlow) {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
    
    // Slight delay for the glow parallax effect
    setTimeout(() => {
      cursorGlow.style.left = e.clientX + "px";
      cursorGlow.style.top = e.clientY + "px";
    }, 40);
  }
});

// Add hover effect for links and interactive cards
const interactiveElements = document.querySelectorAll("a, button, .bento-card, .project-card, .cert-card");

interactiveElements.forEach(el => {
  el.addEventListener("mouseenter", () => {
    if(cursor) cursor.classList.add("hovering");
    if(cursorGlow) cursorGlow.classList.add("hovering");
  });
  el.addEventListener("mouseleave", () => {
    if(cursor) cursor.classList.remove("hovering");
    if(cursorGlow) cursorGlow.classList.remove("hovering");
  });
});

// Theme Toggling Logic
const themeToggleBtn = document.getElementById('theme-toggle');
const currentTheme = localStorage.getItem('theme') || 'dark';

if (currentTheme === 'light') {
  document.documentElement.setAttribute('data-theme', 'light');
}

if (themeToggleBtn) {
  themeToggleBtn.addEventListener('click', () => {
    let theme = document.documentElement.getAttribute('data-theme');
    if (theme === 'light') {
      document.documentElement.removeAttribute('data-theme');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
      localStorage.setItem('theme', 'light');
    }
  });
}