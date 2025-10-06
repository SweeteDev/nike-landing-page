//acardion elements
const acardion = document.querySelectorAll('.acardion input[type="checkbox"]');
// hover-section elements
const hoverSection = document.querySelector(".hover-section");
const topWrapper = document.querySelector(".top-wrapper");

// acardion codes
acardion.forEach((cb) => {
  cb.addEventListener("change", () => {
    if (cb.checked) {
      acardion.forEach((others) => {
        if (others != cb) others.checked = false;
      });
    }
  });
});

// hover-section codes
const menuMaxHeight = 384; // px

hoverSection.addEventListener("mouseenter", () => {
  topWrapper.style.marginBottom = menuMaxHeight + "px";
});

hoverSection.addEventListener("mouseleave", () => {
  topWrapper.style.marginBottom = "0";
});
