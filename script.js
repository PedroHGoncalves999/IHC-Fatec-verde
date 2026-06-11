const modal = document.getElementById("imageModal");
const modalImage = document.getElementById("modal-image");
const modalTitle = document.getElementById("modal-title");
const modalCategory = document.getElementById("modal-category");
const modalDescription = document.getElementById("modal-description");

document.querySelectorAll(".gallery-card").forEach(card => {

    card.addEventListener("click", () => {

        modal.style.display = "flex";

        modalImage.src = card.querySelector("img").src;

        modalTitle.textContent = card.dataset.title;
        modalCategory.textContent = card.dataset.category;
        modalDescription.textContent = card.dataset.description;

    });

});

document.querySelector(".close").addEventListener("click", () => {

    modal.style.display = "none";

});

modal.addEventListener("click", e => {

    if (e.target === modal) {
        modal.style.display = "none";
    }

});