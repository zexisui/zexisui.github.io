
const photos = window.GALLERY_PHOTOS || [];
const filters = document.getElementById("gallery-filters");
const grid = document.getElementById("gallery-grid");
const lightbox = document.getElementById("gallery-lightbox");
const full = document.getElementById("gallery-full");
const counter = document.getElementById("gallery-counter");

const categories = [
    "Highlights",
    ...new Set(photos.map(p => p.category).sort())
];

let visible = [];
let current = 0;


function shufflePhotos(items) {
    const result = [...items];

    for (let i = result.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
}

const featuredPhotos = shufflePhotos(
    [...new Set(photos.map(p => p.category))]
        .map(category => {
            const group = photos.filter(
                p => p.category === category
            );
            return group[
                Math.floor(Math.random() * group.length)
            ];
        })
);

function render(category) {
    visible = category === "Highlights"
        ? featuredPhotos
        : photos.filter(p => p.category === category);

    grid.replaceChildren();

    filters.querySelectorAll("button").forEach(btn => {
        const active = btn.textContent === category;
        btn.classList.toggle("active", active);
        btn.setAttribute("aria-pressed", active);
    });

    visible.forEach((photo, index) => {
        const button = document.createElement("button");
        button.className = "gallery-photo";
        if (category === "Highlights") {
            button.dataset.category = photo.category;
        }
        button.setAttribute("aria-label",
            (category === "Highlights" ? "Explore " : "View photo: ") + photo.category);
        button.style.cursor = category === "Highlights" ? "pointer" : "zoom-in";

        const img = document.createElement("img");
        img.src = photo.src;
        img.alt = photo.category + " gallery photo";
        img.loading = "lazy";
        img.decoding = "async";

        button.appendChild(img);
        button.addEventListener("click", () => {
            if (category === "Highlights") {
                render(photo.category);
                return;
            }

            current = index;
            showPhoto();
            lightbox.showModal();
        });

        grid.appendChild(button);
    });
}

categories.forEach(category => {
    const button = document.createElement("button");
    button.textContent = category;
    button.addEventListener("click", () => render(category));
    filters.appendChild(button);
});

function showPhoto() {
    if (!visible.length) return;
    full.src = visible[current].src;
    full.alt = visible[current].category + " gallery photo";
    counter.textContent = `${current + 1} / ${visible.length}`;
}

function move(step) {
    if (!visible.length) return;
    current = (current + step + visible.length) % visible.length;
    showPhoto();
}

document.getElementById("gallery-close").onclick = () => lightbox.close();
document.getElementById("gallery-prev").onclick = () => move(-1);
document.getElementById("gallery-next").onclick = () => move(1);

lightbox.addEventListener("click", e => {
    if (e.target === lightbox) lightbox.close();
});

document.addEventListener("keydown", e => {
    if (!lightbox.open) return;
    if (e.key === "ArrowLeft") move(-1);
    if (e.key === "ArrowRight") move(1);
});

render("Highlights");
