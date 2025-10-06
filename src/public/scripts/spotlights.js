const seeAllBtn = document.querySelector(".see-all-btn");
const cancelShopBtn = document.querySelector(".cancel-shop-btn");
const shopWrapper = document.querySelector(".shop-mobile-wrapper");

seeAllBtn.addEventListener("click", () => {
  shopWrapper.classList.add("active-shop-mobile-wrapper");
  document.body.style.overflow = "hidden";
  shopWrapper.style.overflow = "hidden";
});

cancelShopBtn.addEventListener("click", () => {
  shopWrapper.classList.remove("active-shop-mobile-wrapper");
  document.body.style.overflow = "auto";
});
