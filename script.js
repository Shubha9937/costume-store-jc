const costumes = [
  {
    name: "Marathi Traditional Set",
    category: "Traditional",
    price: "From Rs. 450",
    description: "A bright cultural outfit suited for folk dance and school events.",
  },
  {
    name: "Krishna Costume",
    category: "Mythological",
    price: "From Rs. 500",
    description: "Includes character styling for devotional programs and plays.",
  },
  {
    name: "Annual Day Dance Outfit",
    category: "School",
    price: "From Rs. 350",
    description: "Simple coordinated costume option for group performances.",
  },
  {
    name: "Doctor Fancy Dress",
    category: "Fancy Dress",
    price: "From Rs. 300",
    description: "A lightweight outfit for fancy dress competitions.",
  },
  {
    name: "Navratri Festival Dress",
    category: "Festival",
    price: "From Rs. 600",
    description: "Colorful festive wear for garba nights and cultural gatherings.",
  },
  {
    name: "Rajasthani Folk Costume",
    category: "Traditional",
    price: "From Rs. 550",
    description: "Detailed folk costume suitable for stage programs and cultural days.",
  },
];

const costumeList = document.querySelector("#costume-list");
const resultCount = document.querySelector("#result-count");
const filterButtons = document.querySelectorAll(".filter-button");
const aiButton = document.querySelector("#ai-button");
const aiMessage = document.querySelector("#ai-message");

function renderCostumes(selectedCategory = "all") {
  const filteredCostumes =
    selectedCategory === "all"
      ? costumes
      : costumes.filter((costume) => costume.category === selectedCategory);

  costumeList.innerHTML = filteredCostumes
    .map(
      (costume) => `
        <article class="costume-card">
          <div class="costume-meta">
            <span>${costume.category}</span>
            <span>${costume.price}</span>
          </div>
          <h3>${costume.name}</h3>
          <p>${costume.description}</p>
        </article>
      `
    )
    .join("");

  resultCount.textContent = `Showing ${filteredCostumes.length} costume${
    filteredCostumes.length === 1 ? "" : "s"
  }`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => {
      item.classList.remove("active");
      item.setAttribute("aria-pressed", "false");
    });
    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");
    renderCostumes(button.dataset.category);
  });
});

aiButton.addEventListener("click", () => {
  aiMessage.textContent =
    "AI recommendations are planned for a future version of this demo.";
});

renderCostumes();
