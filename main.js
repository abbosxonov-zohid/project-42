const list = document.getElementById("list");
let draggedItem = null;

list.addEventListener("dragstart", (e) => {
    if (e.target.tagName !== "LI") return;
    draggedItem = e.target;
    e.target.classList.add("dragging");
});

list.addEventListener("dragend", (e) => {
    e.target.classList.remove("dragging");
    draggedItem = null;
});

list.addEventListener("dragover", (e) => {
    e.preventDefault(); // MUHIM
    const target = e.target;

    if (target.tagName === "LI" && target !== draggedItem) {
        const rect = target.getBoundingClientRect();
        const next =
            (e.clientY - rect.top) > rect.height / 2;

        list.insertBefore(
            draggedItem,
            next ? target.nextSibling : target
        );
    }
});
