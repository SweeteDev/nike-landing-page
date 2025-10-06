//Nav Links Elements
const searchBox = document.querySelector(".search-btn");
const inputBtn = document.querySelector(".input-btn");
const cancelBtn = document.querySelector(".cancel-btn");
const searchOverlay = document.querySelector(".search-overlay");

//mobile menu Elements
const wrapper = document.getElementById("mobileMenuWrapper");
const backdrop = document.getElementById("backdrop");
const sidebar = document.getElementById("sidebar");
const openBtn = document.getElementById("open-btn");
const closeBtn = document.getElementById("close-btn");

//showing search overlay function
showSearchOverlay = () => {
  searchOverlay.classList.add("show-search-overlay");
};
//events
searchBox.addEventListener("click", () => {
  showSearchOverlay();
});
inputBtn.addEventListener("click", () => {
  showSearchOverlay();
});

cancelBtn.addEventListener("click", () => {
  searchOverlay.classList.remove("show-search-overlay");
});

//showing mobile menu
const showingMobileMenu = () => {
  wrapper.classList.toggle("active-wrapper");
  backdrop.classList.toggle("active-backdrop");
  sidebar.classList.toggle("active-sidebar");
};
//open mobile menu
openBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  document.body.style.overflow = "hidden";
  showingMobileMenu();
});
//close mobile menu
closeBtn.addEventListener("click", () => {
  document.body.style.overflow = "";
  showingMobileMenu();
});

// close menu when click on documnet
sidebar.addEventListener("click", (e) => {
  e.stopPropagation();
});

document.addEventListener("click", () => {
  if (wrapper.classList.contains("active-wrapper")) {
    document.body.style.overflow = "";
    showingMobileMenu();
  }
});
