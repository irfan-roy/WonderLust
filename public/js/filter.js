// included texes
let taxSwitch = document.getElementById("switchCheckDefault");
taxSwitch.addEventListener("click", () => {
  let taxInfo = document.getElementsByClassName("tax-info");
  for (tax of taxInfo) {
    if (tax.style.display != "inline") tax.style.display = "inline";
    else tax.style.display = "none";
  }
});

// filter by category

let activeCategory = "all";

function filterByCategory(category, clickedElement) {
  const listings = document.querySelectorAll(".listing-link");
  const buttons = document.querySelectorAll("#filters .filter");
  buttons.forEach((btn) => btn.classList.remove("active"));
  clickedElement.classList.add("active");
  listings.forEach((listing) => {
    const itemCategory = listing.getAttribute("data-category");
    if (category == "all" || itemCategory === category) {
      listing.style.display = "block";
    } else {
      listing.style.display = "none";
    }
  });
}

// search filter
function applyFilter() {
  const search_input = document
    .querySelector(".search_inp")
    .value.toLowerCase();

  const listings = document.querySelectorAll(".listing-link");

  listings.forEach((listing) => {
    const text = listing.innerText.toLowerCase();
    const category = listing.getAttribute("data-category");
    const matchCategory =
      activeCategory === "all" || category === activeCategory;

    const matchSearch = text.includes(search_input);

    if (matchCategory && matchSearch) {
      listing.style.display = "block";
    } else {
      listing.style.display = "none";
    }
  });
}
//
const search_input = document.querySelector(".search_inp");
