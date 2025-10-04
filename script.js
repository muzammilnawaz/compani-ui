const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  navMenu.classList.toggle('active');
});

document.querySelectorAll('.nav-list a').forEach(link =>
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  })
);

let currentSlide = 0;
let slideInterval;
const slides = document.querySelectorAll('.slide');
const indicators = document.querySelectorAll('.indicator');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

function showSlide(index) {
  if (slides.length === 0) return;
  
  slides.forEach(slide => slide.classList.remove('active'));
  indicators.forEach(indicator => indicator.classList.remove('active'));
  
  if (slides[index]) {
    slides[index].classList.add('active');
  }
  if (indicators[index]) {
    indicators[index].classList.add('active');
  }
}

function nextSlide() {
  if (slides.length === 0) return;
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

function prevSlide() {
  if (slides.length === 0) return;
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
}

function startSlideShow() {
  if (slides.length > 1) {
    slideInterval = setInterval(nextSlide, 5000);
  }
}

function stopSlideShow() {
  if (slideInterval) {
    clearInterval(slideInterval);
  }
}

document.addEventListener('DOMContentLoaded', () => {
  if (slides.length > 0) {
    showSlide(0);
    startSlideShow();
  }
});

if (nextBtn) {
  nextBtn.addEventListener('click', () => {
    stopSlideShow();
    nextSlide();
    startSlideShow();
  });
}

if (prevBtn) {
  prevBtn.addEventListener('click', () => {
    stopSlideShow();
    prevSlide();
    startSlideShow();
  });
}

indicators.forEach((indicator, index) => {
  indicator.addEventListener('click', () => {
    stopSlideShow();
    currentSlide = index;
    showSlide(currentSlide);
    startSlideShow();
  });
});

let lastScroll = 0;
const contactStrip = document.querySelector('.contact-strip');

if (contactStrip) {
  window.addEventListener('scroll', () => {
    const current = window.pageYOffset;
    
    if (window.innerWidth <= 768) {
      if (current > lastScroll && current > 200) {
        contactStrip.style.transform = 'translateX(100%)';
      } else {
        contactStrip.style.transform = 'translateX(0)';
      }
    } else {
      contactStrip.style.transform = 'translateX(0)';
    }
    lastScroll = current;
  });
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      const offsetTop = target.offsetTop - 80; 
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  });
});

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const formData = new FormData(contactForm);
    const name = contactForm.querySelector('input[type="text"]').value;
    const phone = contactForm.querySelector('input[type="tel"]').value;
    const email = contactForm.querySelector('input[type="email"]').value;
    const comments = contactForm.querySelector('textarea').value;
    
    if (!name || !phone || !email) {
      alert('Please fill in all required fields.');
      return;
    }
    
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phoneRegex.test(phone.replace(/\D/g, ''))) {
      alert('Please enter a valid 10-digit mobile number.');
      return;
    }
    
    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('Please enter a valid email address.');
      return;
    }
    
    // Simulate form submission
    const submitBtn = contactForm.querySelector('.btn-enquire');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert('Thank you for your enquiry! We will contact you soon.');
      contactForm.reset();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

// Intersection Observer for Animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('fade-in-up');
      observer.unobserve(entry.target); // Stop observing after animation
    }
  });
}, observerOptions);

// Observe all sections for animation
document.querySelectorAll('section').forEach(section => {
  observer.observe(section);
});

// Navbar Background Change on Scroll
const navbar = document.querySelector('.navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      navbar.style.background = 'rgba(255, 255, 255, 0.95)';
      navbar.style.backdropFilter = 'blur(10px)';
    } else {
      navbar.style.background = 'var(--bg)';
      navbar.style.backdropFilter = 'none';
    }
  });
}

// Gallery Lightbox Effect
const galleryItems = document.querySelectorAll('.gallery-item img');
galleryItems.forEach(img => {
  img.addEventListener('click', () => {
    // Create lightbox
    const lightbox = document.createElement('div');
    lightbox.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.9);
      display: flex;
      align-items: center;
      justify-content: center;
      z-index: 10000;
      cursor: pointer;
    `;
    
    const lightboxImg = document.createElement('img');
    lightboxImg.src = img.src;
    lightboxImg.style.cssText = `
      max-width: 90%;
      max-height: 90%;
      object-fit: contain;
      border-radius: 10px;
    `;
    
    lightbox.appendChild(lightboxImg);
    document.body.appendChild(lightbox);
    
    // Close lightbox on click
    lightbox.addEventListener('click', () => {
      document.body.removeChild(lightbox);
    });
  });
});

// Pricing Table Row Hover Effects
const pricingRows = document.querySelectorAll('.pricing-table tbody tr');
pricingRows.forEach(row => {
  row.addEventListener('mouseenter', () => {
    row.style.transform = 'scale(1.02)';
    row.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
  });
  
  row.addEventListener('mouseleave', () => {
    row.style.transform = 'scale(1)';
    row.style.boxShadow = 'none';
  });
});

// Floor Plan Modal - Now opens modal
const floorplanButtons = document.querySelectorAll('.floorplan-item button');
floorplanButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
});

// Amenities Hover Effects
const amenityItems = document.querySelectorAll('.amenity-item');
amenityItems.forEach(item => {
  item.addEventListener('mouseenter', () => {
    item.style.transform = 'translateY(-5px) scale(1.05)';
  });
  
  item.addEventListener('mouseleave', () => {
    item.style.transform = 'translateY(0) scale(1)';
  });
});

// Connectivity Items Animation
const connectivityItems = document.querySelectorAll('.connectivity-item');
connectivityItems.forEach((item, index) => {
  item.style.animationDelay = `${index * 0.1}s`;
  item.classList.add('fade-in-up');
});

// Call Back Button Functionality - Now opens modal
const callbackBtn = document.querySelector('.btn-callback');
if (callbackBtn) {
  callbackBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
}

const enquireButtons = document.querySelectorAll('.btn-enquire');
enquireButtons.forEach(button => {
  if (!button.closest('form')) {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  }
});

// Request Brochure Button - Now opens modal
const brochureBtn = document.querySelector('.btn-primary');
if (brochureBtn && brochureBtn.textContent.includes('Brochure')) {
  brochureBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
}

// Request All Amenities Button - Now opens modal
const amenitiesBtn = document.querySelector('.amenities-cta .btn-primary');
if (amenitiesBtn) {
  amenitiesBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
}

// Request Location Details Button - Now opens modal
const locationBtn = document.querySelector('.connectivity .btn-primary');
if (locationBtn) {
  locationBtn.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
}

// Pricing Table Button Functionality - Now opens modal
const pricingButtons = document.querySelectorAll('.pricing-table .btn-outline');
pricingButtons.forEach(button => {
  button.addEventListener('click', (e) => {
    e.preventDefault();
    openModal();
  });
});

// Lazy Loading for Images
const images = document.querySelectorAll('img');
const imageObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const img = entry.target;
      
      // Only add transition if image loads successfully
      if (img.complete && img.naturalHeight !== 0) {
        img.style.opacity = '1';
      } else {
        img.style.opacity = '0';
        img.style.transition = 'opacity 0.3s ease';
        
        img.onload = () => {
          img.style.opacity = '1';
        };
        
        img.onerror = () => {
          img.style.opacity = '1'; // Show fallback image
        };
      }
      
      observer.unobserve(img);
    }
  });
});

images.forEach(img => {
  imageObserver.observe(img);
});

// Keyboard Navigation
document.addEventListener('keydown', (e) => {
  // Escape key closes mobile menu
  if (e.key === 'Escape') {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
  }
  
  // Arrow keys for hero slider
  if (e.key === 'ArrowLeft') {
    prevSlide();
  } else if (e.key === 'ArrowRight') {
    nextSlide();
  }
});

let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
  touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
  touchEndX = e.changedTouches[0].screenX;
  handleSwipe();
});

function handleSwipe() {
  const swipeThreshold = 50;
  const diff = touchStartX - touchEndX;
  
  if (Math.abs(diff) > swipeThreshold) {
    if (diff > 0) {
      nextSlide();
    } else {
      prevSlide();
    }
  }
}

function debounce(func, wait) {
  let timeout;
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout);
      func(...args);
    };
    clearTimeout(timeout);
    timeout = setTimeout(later, wait);
  };
}

const debouncedScrollHandler = debounce(() => {
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Modal Functionality
const modal = document.getElementById('enquiryModal');
const modalForm = document.getElementById('modalForm');
const closeBtn = document.querySelector('.close');
const nameError = document.getElementById('nameError');

// Open modal function
function openModal() {
  if (modal) {
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
    // Focus on first input
    setTimeout(() => {
      const firstInput = modal.querySelector('input[type="text"]');
      if (firstInput) firstInput.focus();
    }, 100);
  }
}

// Close modal function
function closeModal() {
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
    // Reset form
    if (modalForm) {
      modalForm.reset();
      // Hide error messages
      const errorMessages = modal.querySelectorAll('.error-message');
      errorMessages.forEach(error => error.classList.remove('show'));
    }
  }
}

// Close modal when clicking the X button
if (closeBtn) {
  closeBtn.addEventListener('click', closeModal);
}

// Close modal when clicking outside of it
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });
}

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && modal && modal.style.display === 'block') {
    closeModal();
  }
});

// Modal form validation and submission
if (modalForm) {
  modalForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('modalName').value.trim();
    const phone = document.getElementById('modalPhone').value.trim();
    const email = document.getElementById('modalEmail').value.trim();
    const comments = document.getElementById('modalComments').value.trim();
    
    const errorMessages = modal.querySelectorAll('.error-message');
    errorMessages.forEach(error => error.classList.remove('show'));
    
    let hasError = false;
    
    if (!name || name.length < 2) {
      if (nameError) {
        nameError.classList.add('show');
      }
      hasError = true;
    }
    
    // Phone validation
    const phoneRegex = /^[6-9]\d{9}$/;
    if (!phone || !phoneRegex.test(phone.replace(/\D/g, ''))) {
      const phoneError = document.getElementById('phoneError');
      if (!phoneError) {
        const phoneGroup = document.querySelector('.phone-input').parentElement;
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.id = 'phoneError';
        errorDiv.textContent = 'Please enter a valid 10-digit mobile number.';
        phoneGroup.appendChild(errorDiv);
      }
      document.getElementById('phoneError').classList.add('show');
      hasError = true;
    }
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email || !emailRegex.test(email)) {
      const emailError = document.getElementById('emailError');
      if (!emailError) {
        const emailGroup = document.querySelector('#modalEmail').parentElement;
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.id = 'emailError';
        errorDiv.textContent = 'Please enter a valid email address.';
        emailGroup.appendChild(errorDiv);
      }
      document.getElementById('emailError').classList.add('show');
      hasError = true;
    }
    
    if (hasError) {
      return;
    }
    
    const submitBtn = modalForm.querySelector('.modal-submit-btn');
    const originalText = submitBtn.textContent;
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
      alert('Thank you for your enquiry! We will contact you soon.');
      closeModal();
      submitBtn.textContent = originalText;
      submitBtn.disabled = false;
    }, 2000);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');
  
  if (slides.length > 0) {
    showSlide(0);
    startSlideShow();
  }
  
  if (contactStrip && window.innerWidth > 768) {
    contactStrip.style.transform = 'translateX(0)';
  }
  
  if (contactStrip) {
    contactStrip.style.position = 'fixed';
    contactStrip.style.top = '0';
    contactStrip.style.right = '0';
    contactStrip.style.zIndex = '1000';
  }
  
  console.log('TVS Emerald Auralis website loaded successfully!');
});