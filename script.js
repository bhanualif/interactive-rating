const ratingBtns = document.querySelectorAll(".rating-btn");
const submitBtn = document.querySelector(".submit-btn");
const ratingState = document.getElementById("rating-state");
const thankyouState = document.getElementById("thankyou-state");
const selectedRating = document.getElementById("selected-rating");

let chosenRating = null;

ratingBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    // Reset active class
    ratingBtns.forEach((b) => b.classList.remove("active"));
    // Add active to clicked button
    btn.classList.add("active");
    chosenRating = btn.textContent;
  });
});

submitBtn.addEventListener("click", () => {
  if (chosenRating) {
    selectedRating.textContent = chosenRating;
    ratingState.classList.add("hidden");
    thankyouState.classList.remove("hidden");
  } else {
    alert("Please select a rating first!");
  }
});
