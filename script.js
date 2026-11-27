// ===============================
// EMBER & SPICE JAVASCRIPT
// ===============================

document.addEventListener("DOMContentLoaded", () => {

  // 1. MOBILE NAVIGATION
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  menuToggle.addEventListener("click", () => {
    navMenu.classList.toggle("open");

    const isOpen = navMenu.classList.contains("open");
    menuToggle.textContent = isOpen ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", isOpen);
  });

  // Close mobile menu when clicking a navigation link
  navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });


  // 2. MENU FILTER
  const filterButtons = document.querySelectorAll(".filter-btn");
  const menuCards = document.querySelectorAll(".menu-card");

  filterButtons.forEach(button => {
    button.addEventListener("click", () => {

      // Remove active state from all buttons
      filterButtons.forEach(btn => btn.classList.remove("active"));

      // Activate selected button
      button.classList.add("active");

      const filter = button.dataset.filter;

      // Show/hide menu cards
      menuCards.forEach(card => {
        const category = card.dataset.category;

        if (filter === "all" || category === filter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });


  // 3. RESERVATION MODAL
  const modal = document.getElementById("bookingModal");
  const closeModalButton = document.getElementById("closeModal");

  window.openBooking = function () {
    modal.classList.add("open");
    document.body.classList.add("modal-open");
  };

  function closeBooking() {
    modal.classList.remove("open");
    document.body.classList.remove("modal-open");
  }

  closeModalButton.addEventListener("click", closeBooking);

  // Close when clicking outside modal content
  modal.addEventListener("click", event => {
    if (event.target === modal) {
      closeBooking();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && modal.classList.contains("open")) {
      closeBooking();
    }
  });


  // 4. SET MINIMUM BOOKING DATE TO TODAY
  const dateInput = document.getElementById("bookingDate");

  const today = new Date();
  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  )
    .toISOString()
    .split("T")[0];

  dateInput.min = localToday;


  // 5. BOOKING FORM DEMO
  const bookingForm = document.getElementById("bookingForm");

  bookingForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = document.getElementById("guestName").value.trim();
    const email = document.getElementById("guestEmail").value.trim();
    const date = document.getElementById("bookingDate").value;
    const time = document.getElementById("bookingTime").value;
    const guests = document.getElementById("guestCount").value;

    if (!name || !email || !date || !time || !guests) {
      alert("Please complete all reservation details.");
      return;
    }

    // This is a portfolio demo only.
    // It does NOT send data to a server.
    alert(
      `Thank you, ${name}!\n\n` +
      `Your demo reservation request:\n` +
      `Date: ${date}\n` +
      `Time: ${time}\n` +
      `Guests: ${guests}\n\n` +
      `This is a fictional restaurant website. ` +
      `No actual booking has been made.`
    );

    bookingForm.reset();
    dateInput.min = localToday;
    closeBooking();
  });


  // 6. SCROLL REVEAL ANIMATION
  const revealElements = document.querySelectorAll(
    ".about-image, .about-content, .menu-card, " +
    ".experience-content, .review-card, .location-info, .map-container"
  );

  revealElements.forEach(element => {
    element.classList.add("reveal");
  });

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.12
  });

  revealElements.forEach(element => observer.observe(element));

});