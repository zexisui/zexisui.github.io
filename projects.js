
const additionalProjects = [
    // Add future projects here.
];

function renderAdditionalProjects() {
    const container = document.querySelector(".project-showcase");
    if (!container) return;

    additionalProjects.forEach((project, index) => {
        const card = document.createElement("article");
        card.className = "project-card";

        const visual = document.createElement("div");
        visual.className = "project-visual";

        if (project.image) {
            const image = document.createElement("img");
            image.src = project.image;
            image.alt = project.title;
            image.style.cssText =
                "width:100%;height:145px;object-fit:contain;";
            visual.appendChild(image);
        }

        const caption = document.createElement("div");
        caption.className = "visual-caption";
        caption.textContent = project.category || "Analytics Project";
        visual.appendChild(caption);

        const content = document.createElement("div");
        content.className = "project-content";

        const type = document.createElement("div");
        type.className = "project-type";
        type.textContent =
            String(index + 3).padStart(2, "0") +
            " / " + project.type.toUpperCase();

        const title = document.createElement("h3");
        title.textContent = project.title;

        const description = document.createElement("p");
        description.textContent = project.description;

        content.append(type, title, description);

        if (project.highlight) {
            const highlight = document.createElement("p");
            highlight.textContent = project.highlight;
            content.appendChild(highlight);
        }

        const tags = document.createElement("div");
        tags.className = "project-tags";

        (project.technologies || []).forEach(technology => {
            const tag = document.createElement("span");
            tag.textContent = technology;
            tags.appendChild(tag);
        });

        content.appendChild(tags);

        if (project.github) {
            const link = document.createElement("a");
            link.className = "project-link";
            link.href = project.github;
            link.target = "_blank";
            link.rel = "noopener noreferrer";
            link.textContent = "View on GitHub ↗";
            content.appendChild(link);
        }

        card.append(visual, content);
        container.appendChild(card);
    });
}

renderAdditionalProjects();
