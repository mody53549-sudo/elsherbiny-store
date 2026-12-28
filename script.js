document.addEventListener("DOMContentLoaded", () => {

  // ==============================
  // NAVBAR SHOW / HIDE ON SCROLL
  // ==============================

  const navbar = document.querySelector(".navbar");
  let lastScrollY = window.scrollY;

  if (navbar) {
    window.addEventListener("scroll", () => {

      // Keep navbar visible on mobile
      if (window.innerWidth <= 768) {
        navbar.classList.remove("hide");
        lastScrollY = window.scrollY;
        return;
      }

      const currentScrollY = window.scrollY;

      if (currentScrollY > lastScrollY && currentScrollY > 120) {
        navbar.classList.add("hide");
      } else {
        navbar.classList.remove("hide");
      }

      lastScrollY = currentScrollY;
    });
  }


  // ==============================
  // REVIEWS SLIDER
  // ==============================

  const reviewsTrack = document.querySelector("#reviewsTrack");
  const reviewCards = document.querySelectorAll(".review-card");

  const nextButton = document.querySelector("#reviewNext");
  const prevButton = document.querySelector("#reviewPrev");

  let reviewIndex = 0;

  function updateReviewsSlider() {

    if (!reviewsTrack || reviewCards.length === 0) return;

    reviewsTrack.style.transform =
      `translateX(-${reviewIndex * 100}%)`;

  }

  if (nextButton && reviewCards.length > 0) {

    nextButton.addEventListener("click", () => {

      reviewIndex++;

      if (reviewIndex >= reviewCards.length) {
        reviewIndex = 0;
      }

      updateReviewsSlider();

    });

  }

  if (prevButton && reviewCards.length > 0) {

    prevButton.addEventListener("click", () => {

      reviewIndex--;

      if (reviewIndex < 0) {
        reviewIndex = reviewCards.length - 1;
      }

      updateReviewsSlider();

    });

  }

  updateReviewsSlider();


  // ==============================
  // SMOOTH SCROLL
  // ==============================

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (target) {

        event.preventDefault();

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      }

    });

  });


  // ==============================
  // CURRENT YEAR
  // ==============================

  const yearElement = document.querySelector("#current-year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  // ==============================
  // IMAGE ERROR CHECK
  // ==============================

  document.querySelectorAll("img").forEach((img) => {

    img.addEventListener("error", () => {

      console.error(
        "Image not found:",
        img.getAttribute("src")
      );

    });

  });

});