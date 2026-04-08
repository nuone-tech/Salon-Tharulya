/**
 * Salon Tharulya - Main JavaScript File
 * Handles interactivity, animations, and dynamic content
 */

// ========================================
// Initialize AOS (Animate On Scroll)
// ========================================
document.addEventListener("DOMContentLoaded", function () {
  // Initialize AOS
  AOS.init({
    duration: 800,
    easing: "ease-out-cubic",
    once: true,
    offset: 80,
    disable: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  });

  // Initialize all components
  initNavbar();
  initMobileMenu();
  initBackToTop();
  initGallery();
  initContactForm();
  initSmoothScroll();
});

// ========================================
// Navbar Scroll Effect
// ========================================
function initNavbar() {
  const navbar = document.getElementById("navbar");
  const scrollThreshold = 100;

  function handleScroll() {
    if (window.scrollY > scrollThreshold) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  }

  // Initial check
  handleScroll();

  // Add scroll listener with throttle
  let ticking = false;
  window.addEventListener("scroll", function () {
    if (!ticking) {
      window.requestAnimationFrame(function () {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  });
}

// ========================================
// Mobile Menu Toggle
// ========================================
function initMobileMenu() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  const menuLinks = mobileMenu.querySelectorAll("a");

  if (!menuBtn || !mobileMenu) return;

  function toggleMenu() {
    const isOpen = !mobileMenu.classList.contains("hidden");

    if (isOpen) {
      mobileMenu.classList.add("hidden");
      menuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
      menuBtn.setAttribute("aria-expanded", "false");
    } else {
      mobileMenu.classList.remove("hidden");
      menuBtn.innerHTML = '<i class="fas fa-times text-xl"></i>';
      menuBtn.setAttribute("aria-expanded", "true");
    }
  }

  menuBtn.addEventListener("click", toggleMenu);

  // Close menu when clicking links
  menuLinks.forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.add("hidden");
      menuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
    });
  });

  // Close menu when clicking outside
  document.addEventListener("click", (e) => {
    if (!menuBtn.contains(e.target) && !mobileMenu.contains(e.target)) {
      mobileMenu.classList.add("hidden");
      menuBtn.innerHTML = '<i class="fas fa-bars text-xl"></i>';
    }
  });
}

// ========================================
// Back to Top Button
// ========================================
function initBackToTop() {
  const backToTopBtn = document.getElementById("back-to-top");
  const showThreshold = 500;

  if (!backToTopBtn) return;

  function toggleVisibility() {
    if (window.scrollY > showThreshold) {
      backToTopBtn.classList.add("visible");
    } else {
      backToTopBtn.classList.remove("visible");
    }
  }

  // Initial check
  toggleVisibility();

  // Scroll listener
  window.addEventListener("scroll", throttle(toggleVisibility, 100));

  // Click handler
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  });
}

// ========================================
// Gallery Functionality
// ========================================
function initGallery() {
  const galleryGrid = document.getElementById("gallery-grid");
  const filterButtons = document.querySelectorAll(".gallery-filter");

  if (!galleryGrid) return;

  // Gallery Data
  const galleryItems = [
    {
      id: 1,
      category: "bridal",
      title: "Traditional Kandyan Bride",
      icon: "fa-crown",
      gradient: "from-rose to-rose-dark",
    },
    {
      id: 2,
      category: "hair",
      title: "Elegant Updo Style",
      icon: "fa-cut",
      gradient: "from-gold to-amber-600",
    },
    {
      id: 3,
      category: "nails",
      title: "Floral Nail Art Design",
      icon: "fa-hand-sparkles",
      gradient: "from-pink-400 to-pink-600",
    },
    {
      id: 4,
      category: "makeup",
      title: "Natural Glam Makeup",
      icon: "fa-spa",
      gradient: "from-purple-500 to-purple-700",
    },
    {
      id: 5,
      category: "bridal",
      title: "Modern Western Bride",
      icon: "fa-gem",
      gradient: "from-rose-dark to-rose",
    },
    {
      id: 6,
      category: "hair",
      title: "Balayage Transformation",
      icon: "fa-palette",
      gradient: "from-amber-400 to-orange-500",
    },
    {
      id: 7,
      category: "nails",
      title: "Gel Extension Set",
      icon: "fa-hand-paper",
      gradient: "from-teal-400 to-teal-600",
    },
    {
      id: 8,
      category: "makeup",
      title: "Bridal Makeup Look",
      icon: "fa-magic",
      gradient: "from-red-400 to-rose",
    },
    {
      id: 9,
      category: "bridal",
      title: "Engagement Styling",
      icon: "fa-ring",
      gradient: "from-yellow-400 to-gold",
    },
    {
      id: 10,
      category: "hair",
      title: "Blowout Finish",
      icon: "fa-wind",
      gradient: "from-indigo-400 to-indigo-600",
    },
    {
      id: 11,
      category: "nails",
      title: "French Tip Design",
      icon: "fa-feather",
      gradient: "from-gray-200 to-gray-400",
    },
    {
      id: 12,
      category: "makeup",
      title: "Evening Party Look",
      icon: "fa-star",
      gradient: "from-violet-500 to-purple-600",
    },
  ];

  // Render Gallery Items
  function renderGallery(filter = "all") {
    const filteredItems =
      filter === "all"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter);

    galleryGrid.innerHTML = filteredItems
      .map(
        (item, index) => `
            <div class="gallery-item" data-category="${item.category}" data-aos="zoom-in" data-aos-delay="${index * 50}">
                <div class="gallery-item-bg bg-gradient-to-br ${item.gradient}">
                    <i class="fas ${item.icon} text-4xl text-white/40"></i>
                </div>
                <div class="gallery-item-overlay">
                    <h4 class="gallery-item-title">${item.title}</h4>
                    <span class="gallery-item-category">${item.category}</span>
                </div>
            </div>
        `,
      )
      .join("");

    // Refresh AOS for new elements
    setTimeout(() => {
      AOS.refresh();
    }, 50);
  }

  // Initial render
  renderGallery();

  // Filter functionality
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      // Update active state
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      // Filter gallery
      const filter = btn.dataset.filter;

      // Animate out then in
      galleryGrid.style.opacity = "0";
      galleryGrid.style.transform = "scale(0.98)";

      setTimeout(() => {
        renderGallery(filter);
        galleryGrid.style.opacity = "1";
        galleryGrid.style.transform = "scale(1)";
      }, 200);
    });
  });
}

// ========================================
// Contact Form Handling
// ========================================
function initContactForm() {
  const form = document.getElementById("contact-form");

  if (!form) return;

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form data
    const formData = new FormData(form);
    const data = Object.fromEntries(formData.entries());

    // Basic validation
    if (!data.name || !data.phone) {
      showNotification("Please fill in required fields", "error");
      return;
    }

    // Simulate form submission
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.innerHTML;

    submitBtn.disabled = true;
    submitBtn.innerHTML =
      '<i class="fas fa-spinner fa-spin mr-2"></i>Sending...';

    // Simulate API call
    setTimeout(() => {
      // Create WhatsApp message
      const message = encodeURIComponent(
        `Hello Salon Tharulya!\n\n` +
          `Name: ${data.name}\n` +
          `Phone: ${data.phone}\n` +
          `Service: ${data.service || "Not specified"}\n` +
          `Date: ${data.date || "Not specified"}\n\n` +
          `${data.message || ""}`,
      );

      // Open WhatsApp with pre-filled message
      window.open(`https://wa.me/94776557077?text=${message}`, "_blank");

      // Reset form
      form.reset();
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalText;

      showNotification("Opening WhatsApp to send your inquiry...", "success");
    }, 1000);
  });
}

// ========================================
// Notification System
// ========================================
function showNotification(message, type = "info") {
  // Remove existing notifications
  const existingNotification = document.querySelector(".notification");
  if (existingNotification) {
    existingNotification.remove();
  }

  // Create notification element
  const notification = document.createElement("div");
  notification.className = `notification notification-${type}`;
  notification.innerHTML = `
        <div class="notification-content">
            <i class="fas ${type === "success" ? "fa-check-circle" : type === "error" ? "fa-exclamation-circle" : "fa-info-circle"}"></i>
            <span>${message}</span>
        </div>
    `;

  // Add styles
  Object.assign(notification.style, {
    position: "fixed",
    top: "100px",
    right: "20px",
    zIndex: "9999",
    padding: "1rem 1.5rem",
    borderRadius: "0.75rem",
    backgroundColor:
      type === "success" ? "#10b981" : type === "error" ? "#ef4444" : "#3b82f6",
    color: "white",
    boxShadow: "0 10px 40px rgba(0,0,0,0.2)",
    transform: "translateX(120%)",
    transition: "transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
    maxWidth: "360px",
  });

  // Style content
  const content = notification.querySelector(".notification-content");
  content.style.display = "flex";
  content.style.alignItems = "center";
  content.style.gap = "0.75rem";

  document.body.appendChild(notification);

  // Animate in
  requestAnimationFrame(() => {
    notification.style.transform = "translateX(0)";
  });

  // Auto remove after 4 seconds
  setTimeout(() => {
    notification.style.transform = "translateX(120%)";
    setTimeout(() => notification.remove(), 400);
  }, 4000);
}

// ========================================
// Smooth Scroll for Anchor Links
// ========================================
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href");

      if (href === "#") return;

      const target = document.querySelector(href);

      if (target) {
        e.preventDefault();

        const navHeight = document.getElementById("navbar").offsetHeight;
        const targetPosition =
          target.getBoundingClientRect().top + window.pageYOffset - navHeight;

        window.scrollTo({
          top: targetPosition,
          behavior: "smooth",
        });
      }
    });
  });
}

// ========================================
// Utility Functions
// ========================================

// Throttle function for performance
function throttle(func, limit) {
  let inThrottle;
  return function (...args) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
}

// Debounce function for input events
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
