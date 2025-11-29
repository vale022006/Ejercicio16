const selected = document.getElementById("dropdown-selected");
const list = document.getElementById("dropdown-list");
const arrow = document.getElementById("arrow");

// Abrir / Cerrar
selected.addEventListener("click", () => {
    const open = list.style.display === "block";
    list.style.display = open ? "none" : "block";
    arrow.textContent = open ? "▼" : "▲";
});

// Seleccionar ítem
list.querySelectorAll("li").forEach(item => {
    item.addEventListener("click", () => {
        // Quitar selección previa
        list.querySelectorAll("li").forEach(li => li.classList.remove("selected-item"));

        // Selección actual
        item.classList.add("selected-item");

        // Mostrarlo en el botón
        selected.innerHTML = `${item.textContent} <span class="arrow">▼</span>`;

        // Cerrar lista
        list.style.display = "none";
    });
});
