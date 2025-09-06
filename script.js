// Dark Mode Toggle
const darkModeToggle = document.getElementById("darkModeToggle");
const darkModeToggleMobile = document.getElementById("darkModeToggleMobile");
const html = document.documentElement;

// Check for saved dark mode preference or default to dark mode
if (localStorage.getItem("darkMode") === "false") {
  html.classList.remove("dark");
} else {
  html.classList.add("dark");
}

function toggleDarkMode() {
  html.classList.toggle("dark");
  localStorage.setItem("darkMode", !html.classList.contains("dark"));
}

darkModeToggle?.addEventListener("click", toggleDarkMode);
darkModeToggleMobile?.addEventListener("click", toggleDarkMode);

// Mobile Menu
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuOverlay = document.getElementById("mobileMenuOverlay");
const closeMobileMenu = document.getElementById("closeMobileMenu");

function openMobileMenu() {
  mobileMenu.classList.add("active");
  mobileMenuOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closeMobileMenuFunc() {
  mobileMenu.classList.remove("active");
  mobileMenuOverlay.classList.remove("active");
  document.body.style.overflow = "";
}

mobileMenuToggle?.addEventListener("click", openMobileMenu);
closeMobileMenu?.addEventListener("click", closeMobileMenuFunc);
mobileMenuOverlay?.addEventListener("click", closeMobileMenuFunc);

// Close mobile menu on link click
document.querySelectorAll(".mobile-nav-link").forEach((link) => {
  link.addEventListener("click", closeMobileMenuFunc);
});

// Navbar scroll effect
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    navbar.classList.add("sticky");
  } else {
    navbar.classList.remove("sticky");
  }
});

// Enhanced back to top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.classList.add("show");
  } else {
    backToTop.classList.remove("show");
  }
});

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start"
      });
    }
  });
});

// Testimonials Carousel
let currentTestimonial = 0;
const testimonials = document.querySelectorAll(".testimonial-item");
const testimonialsWrapper = document.getElementById("testimonialsWrapper");
const totalTestimonials = testimonials.length;

function showTestimonial(index) {
  const translateX = -index * 100;
  testimonialsWrapper.style.transform = `translateX(${translateX}%)`;
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % totalTestimonials;
  showTestimonial(currentTestimonial);
}

function prevTestimonial() {
  currentTestimonial =
    (currentTestimonial - 1 + totalTestimonials) % totalTestimonials;
  showTestimonial(currentTestimonial);
}

document
  .getElementById("nextTestimonial")
  ?.addEventListener("click", nextTestimonial);
document
  .getElementById("prevTestimonial")
  ?.addEventListener("click", prevTestimonial);

// Auto-rotate testimonials
setInterval(nextTestimonial, 5000);

// Enhanced Form submission - this is handled in HTML with existing script

// Enhanced scroll animations
const observeElements = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("animate-fadeIn");
      }
    });
  },
  {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px"
  }
);

// Observe all major sections for animations
document.querySelectorAll("section, .card-hover").forEach((el) => {
  observeElements.observe(el);
});

// Add loading animation
window.addEventListener("load", () => {
  document.body.classList.add("loaded");
});

// Enhanced skill bar animations
function animateSkillBars() {
  const skillBars = document.querySelectorAll('.skill-fill');
  
  const skillObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const bar = entry.target;
        const width = bar.style.width;
        bar.style.width = '0%';
        setTimeout(() => {
          bar.style.width = width;
        }, 300);
        skillObserver.unobserve(bar);
      }
    });
  }, { threshold: 0.5 });
  
  skillBars.forEach(bar => {
    skillObserver.observe(bar);
  });
}

// Initialize skill bar animations
document.addEventListener('DOMContentLoaded', animateSkillBars);

// Add typing effect to main heading
function typeWriter(element, text, speed = 100) {
  let i = 0;
  element.innerHTML = '';
  
  function type() {
    if (i < text.length) {
      element.innerHTML += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

// Initialize typing effect for the main heading
setTimeout(() => {
  const mainHeading = document.querySelector('#home h1');
  if (mainHeading) {
    const originalText = mainHeading.textContent;
    typeWriter(mainHeading, originalText, 80);
  }
}, 1000);

// Add parallax effect to hero section
window.addEventListener('scroll', () => {
  const scrolled = window.pageYOffset;
  const hero = document.querySelector('#home');
  if (hero) {
    const rate = scrolled * -0.5;
    hero.style.transform = `translateY(${rate}px)`;
  }
});

// Enhanced project hover effects
document.querySelectorAll('.project-link-btn').forEach(btn => {
  btn.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-3px) scale(1.05)';
  });
  
  btn.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
  });
});

// Add counter animation for metrics
function animateCounters() {
  const counters = document.querySelectorAll('.metric-card .text-2xl');
  
  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const counter = entry.target;
        const target = parseInt(counter.textContent.replace(/\D/g, ''));
        const suffix = counter.textContent.replace(/\d/g, '');
        let current = 0;
        const increment = target / 50;
        
        const updateCounter = () => {
          if (current < target) {
            current += increment;
            counter.textContent = Math.floor(current) + suffix;
            setTimeout(updateCounter, 30);
          } else {
            counter.textContent = target + suffix;
          }
        };
        
        updateCounter();
        counterObserver.unobserve(counter);
      }
    });
  }, { threshold: 0.7 });
  
  counters.forEach(counter => {
    counterObserver.observe(counter);
  });
}

// Initialize counter animations
document.addEventListener('DOMContentLoaded', animateCounters);

// Add smooth reveal animations for sections
const revealElements = document.querySelectorAll('.bg-white, .bg-gray-20');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, {
  threshold: 0.1,
  rootMargin: '0px 0px -100px 0px'
});

revealElements.forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(30px)';
  el.style.transition = 'opacity 0.8s ease, transform 0.8s ease';
  revealObserver.observe(el);
});

// Add enhanced mobile menu animations
document.getElementById('mobileMenuToggle')?.addEventListener('click', function() {
  const icon = this.querySelector('i');
  icon.classList.toggle('fa-bars');
  icon.classList.toggle('fa-times');
});

document.getElementById('closeMobileMenu')?.addEventListener('click', function() {
  const toggleIcon = document.querySelector('#mobileMenuToggle i');
  toggleIcon.classList.add('fa-bars');
  toggleIcon.classList.remove('fa-times');
});