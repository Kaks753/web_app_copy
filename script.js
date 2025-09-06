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

// Back to top button
const backToTop = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  if (window.scrollY > 500) {
    backToTop.style.display = "flex";
  } else {
    backToTop.style.display = "none";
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

// Enhanced Form submission with validation
document.querySelector("form")?.addEventListener("submit", function (e) {
  e.preventDefault();
  
  const name = this.querySelector('input[name="name"]').value.trim();
  const email = this.querySelector('input[name="email"]').value.trim();
  const message = this.querySelector('textarea[name="message"]').value.trim();
  
  // Simple validation
  if (!name || !email || !message) {
    alert('Please fill in all fields.');
    return;
  }
  
  if (!email.includes('@')) {
    alert('Please enter a valid email address.');
    return;
  }
  
  // Success message with better UX
  const submitBtn = this.querySelector('button[type="submit"]');
  const originalText = submitBtn.innerHTML;
  
  submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';
  submitBtn.disabled = true;
  
  setTimeout(() => {
    alert("Thank you for your message, " + name + "! I'll get back to you within 24 hours.");
    this.reset();
    submitBtn.innerHTML = originalText;
    submitBtn.disabled = false;
  }, 1500);
});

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