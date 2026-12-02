const cursorButton = document.querySelector("#cursor-toggle");

if (cursorButton) {
  cursorButton.addEventListener("click", function () {
    const isPaused = document.body.classList.toggle("cursor-paused");

    cursorButton.setAttribute("aria-pressed", String(isPaused));

    cursorButton.textContent = isPaused
      ? "Resume blinking cursor"
      : "Pause blinking cursor";
  });
}


// ---------- SCROLL-TRIGGERED POEM REVEALS ----------

const revealElements = document.querySelectorAll(".reveal");

const prefersReducedMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
).matches;

if (
  "IntersectionObserver" in window &&
  !prefersReducedMotion
) {
  document.documentElement.classList.add("reveal-enabled");

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");

          // Reveal each section only once.
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12
    }
  );

  revealElements.forEach(function (element) {
    revealObserver.observe(element);
  });
}


// ---------- IMAGE PLACEHOLDERS ----------

// Show a labeled placeholder if a photograph hasn't been added yet.

const poemImages = document.querySelectorAll(".image-frame img");

poemImages.forEach(function (image) {
  function showPlaceholder() {
    const frame = image.closest(".image-frame");
    const placeholder = frame.querySelector(".image-placeholder");

    image.hidden = true;

    if (placeholder) {
      placeholder.hidden = false;
    }
  }

  image.addEventListener("error", showPlaceholder);

  // Handle images that failed before this script finished loading.
  if (image.complete && image.naturalWidth === 0) {
    showPlaceholder();
  }
});