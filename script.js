const form = document.querySelector(".form");
const ratingState = document.querySelector(".rating");
const errorMsg = document.querySelector(".error-msg");
const options = document.querySelector(".rating-options");
const thanksState = document.querySelector(".thanks");
const userSelected = document.querySelector(".user-selected");
const thanksCloseBtn = document.querySelector(".thanks-close_btn");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = new FormData(form);
  const selectedOption = formData.get("ratingValue");
  if (selectedOption) {
    thanksState.classList.add("active");
    userSelected.textContent = `${selectedOption}`;
    ratingState.classList.add("in-active");
  } else {
    errorMsg.classList.add("show");
  }
});

thanksCloseBtn.addEventListener("click", () => {
  thanksState.classList.remove("active");
  ratingState.classList.remove("in-active");
});

options.addEventListener("change", (e) => {
  const radioBtn = e.target.closest(".rating-option");
  if (radioBtn) {
    errorMsg.classList.remove("show");
  }
});
