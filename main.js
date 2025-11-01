// Custom cursor removed — using default system cursor

// Loader
const loader = document.querySelector('.loader');
const progress = document.querySelector('.progress');

let loadProgress = 0;
const loadInterval = setInterval(() => {
  loadProgress += Math.floor(Math.random() * 10) + 1;
  if (loadProgress >= 100) {
    loadProgress = 100;
    clearInterval(loadInterval);
    
    setTimeout(() => {
      loader.classList.add('fade-out');
    }, 500);
  }
  progress.style.width = loadProgress + '%';
}, 200);

// Header Scroll Effect
const header = document.querySelector('.header');
const backToTop = document.querySelector('.back-to-top');

window.addEventListener('scroll', () => {
  if (window.scrollY > 100) {
    header.classList.add('scrolled');
    backToTop.classList.add('active');
  } else {
    header.classList.remove('scrolled');
    backToTop.classList.remove('active');
  }
  
  // Scroll Animations
  revealElements();
});

// Mobile Menu Toggle
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
  menuToggle.classList.toggle('active');
  nav.classList.toggle('active');
});

// Close menu when clicking on a link
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    menuToggle.classList.remove('active');
    nav.classList.remove('active');
  });
});

// Hero Slider
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');
const prevBtn = document.querySelector('.prev-slide');
const nextBtn = document.querySelector('.next-slide');
let currentSlide = 0;
let slideInterval;

function showSlide(index) {
  slides.forEach(slide => slide.classList.remove('active'));
  dots.forEach(dot => dot.classList.remove('active'));
  
  slides[index].classList.add('active');
  dots[index].classList.add('active');
  currentSlide = index;
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

// Initialize slider and autoplay
function initSlider() {
  showSlide(0);
  slideInterval = setInterval(nextSlide, 6000);
}

prevBtn.addEventListener('click', () => {
  clearInterval(slideInterval);
  prevSlide();
  slideInterval = setInterval(nextSlide, 6000);
});

nextBtn.addEventListener('click', () => {
  clearInterval(slideInterval);
  nextSlide();
  slideInterval = setInterval(nextSlide, 6000);
});

dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    clearInterval(slideInterval);
    showSlide(index);
    slideInterval = setInterval(nextSlide, 6000);
  });
});

// Testimonial Slider
const testimonialSlides = document.querySelectorAll('.testimonial-slide');
const testimonialDots = document.querySelectorAll('.testimonial-dots .dot');
let currentTestimonial = 0;
let testimonialInterval;

function showTestimonial(index) {
  testimonialSlides.forEach(slide => slide.classList.remove('active'));
  testimonialDots.forEach(dot => dot.classList.remove('active'));
  
  testimonialSlides[index].classList.add('active');
  testimonialDots[index].classList.add('active');
  currentTestimonial = index;
}

function nextTestimonial() {
  currentTestimonial = (currentTestimonial + 1) % testimonialSlides.length;
  showTestimonial(currentTestimonial);
}

// Initialize testimonial slider and autoplay
function initTestimonialSlider() {
  showTestimonial(0);
  testimonialInterval = setInterval(nextTestimonial, 5000);
}

testimonialDots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    clearInterval(testimonialInterval);
    showTestimonial(index);
    testimonialInterval = setInterval(nextTestimonial, 5000);
  });
});

// Scroll Reveal Animation
function revealElements() {
  const revealTexts = document.querySelectorAll('.reveal-text');
  const revealImages = document.querySelectorAll('.reveal-image');
  const revealCards = document.querySelectorAll('.reveal-card');
  
  const windowHeight = window.innerHeight;
  const revealPoint = 150;
  
  // Track last scroll position to determine direction
  const currentScrollY = window.scrollY;
  
  if (!revealElements.lastScrollY) {
    revealElements.lastScrollY = currentScrollY;
  }
  
  // Determine scroll direction
  const isScrollingDown = currentScrollY > revealElements.lastScrollY;
  revealElements.lastScrollY = currentScrollY;
  
  revealTexts.forEach(element => {
    const revealTop = element.getBoundingClientRect().top;
    const isVisible = revealTop < windowHeight - revealPoint;
    
    if (isVisible) {
      element.classList.add('active');
      element.classList.remove('inactive');
    } else if (element.classList.contains('active')) {
      // Only apply reverse animation if element was previously active
      element.classList.remove('active');
      element.classList.add('inactive');
    }
  });
  
  revealImages.forEach(element => {
    const revealTop = element.getBoundingClientRect().top;
    const isVisible = revealTop < windowHeight - revealPoint;
    
    if (isVisible) {
      element.classList.add('active');
      element.classList.remove('inactive');
    } else if (element.classList.contains('active')) {
      element.classList.remove('active');
      element.classList.add('inactive');
    }
  });
  
  revealCards.forEach(element => {
    const revealTop = element.getBoundingClientRect().top;
    const isVisible = revealTop < windowHeight - revealPoint;
    
    if (isVisible) {
      element.classList.add('active');
      element.classList.remove('inactive');
    } else if (element.classList.contains('active')) {
      element.classList.remove('active');
      element.classList.add('inactive');
    }
  });
}

// Parallax effect for visual elements (exclude section headers to avoid moving titles)
function parallaxEffect() {
  // Only apply parallax to images/visual blocks to keep headings stable
  const parallaxElements = document.querySelectorAll('.about-image, .dining-images');
  
  parallaxElements.forEach(element => {
    const scrollPosition = window.scrollY;
    const elementPosition = element.offsetTop;
    const distance = scrollPosition - elementPosition;
    
    if (typeof window.windowHeight === 'undefined') return;

    if (distance < window.windowHeight && distance > -window.windowHeight) {
      const speed = 0.06; // gentle movement
      const yPos = distance * speed;
      element.style.transform = `translateY(${yPos}px)`;
    } else {
      // reset transform when out of range
      element.style.transform = '';
    }
  });
}

// Smooth Scrolling for Anchor Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    
    const targetId = this.getAttribute('href');
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  });
});

// Active Navigation Link on Scroll
const sections = document.querySelectorAll('section');

function setActiveNavLink() {
  let current = '';
  
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.clientHeight;
    
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute('id');
    }
  });
  
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) {
      link.classList.add('active');
    }
  });
}

window.addEventListener('scroll', () => {
  setActiveNavLink();
  parallaxEffect();
});

// Form Submission
const bookingForm = document.getElementById('bookingForm');

if (bookingForm) {
  bookingForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const checkIn = document.getElementById('check-in').value;
    const checkOut = document.getElementById('check-out').value;
    const roomType = document.getElementById('room-type').value;
    const message = document.getElementById('message').value;
    // Build WhatsApp message (owner number is 917073153992)
    let waMsg = `Booking request from website:\nName: ${name}\nPhone: ${phone}\nRoom Type: ${roomType}`;
    if (checkIn) waMsg += `\nCheck-in: ${checkIn}`;
    if (checkOut) waMsg += `\nCheck-out: ${checkOut}`;
    if (message && message.trim()) waMsg += `\nMessage: ${message}`;

    const ownerNumber = '917073153992'; // +91 7073153992
    const waUrl = `https://wa.me/${ownerNumber}?text=${encodeURIComponent(waMsg)}`;

    // Open WhatsApp URL in new tab/window so owner receives the message
    window.open(waUrl, '_blank');

    // Show success message with animation (form preserved for user's reference)
    const formContainer = document.querySelector('.contact-form');
    formContainer.innerHTML = `
      <div class="success-message">
        <i class="fas fa-check-circle"></i>
        <h3>Booking Request Ready</h3>
        <p>We've opened WhatsApp with your booking details. Please send the message to complete the request.</p>
        <p><small>If WhatsApp did not open, you can message the hotel at +91 7073153992.</small></p>
      </div>
    `;

    // Add animation class
    setTimeout(() => {
      document.querySelector('.success-message').classList.add('active');
    }, 100);
  });
}

// Hover effects for interactive elements (cursor visuals removed)
const interactiveElements = document.querySelectorAll('.btn, .room-card, .amenity-card, .gallery-item, .social-link');

interactiveElements.forEach(element => {
  // Custom cursor hover behavior removed — keep placeholder for future hover effects
});

// Initialize everything when the DOM is fully loaded
document.addEventListener('DOMContentLoaded', () => {
  initSlider();
  initTestimonialSlider();
  setActiveNavLink();
  
  // Trigger reveal animations on initial load
  setTimeout(() => {
    revealElements();
  }, 1000);
  
  // Add window height variable for parallax
  window.windowHeight = window.innerHeight;
  
  // Add resize event listener
  window.addEventListener('resize', () => {
    window.windowHeight = window.innerHeight;
  });
});
