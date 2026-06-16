function chooseMode(mode) {
    currentMode = mode;
    localStorage.setItem("currentMode", mode);

    goto(mode === "classic" ? "game" : "difficulty-screen");
}

let currentMode = localStorage.getItem("currentMode") || "classic";

const modes = ["classic", "level"];

document.querySelectorAll("#mode button[data-mode]").forEach(btn => {
    btn.addEventListener("click", () => {
        const mode = btn.dataset.mode;

        currentMode = mode;
        localStorage.setItem("currentMode", mode);

        document.querySelectorAll("#mode button[data-mode]")
            .forEach(b => b.classList.remove("active"));

        btn.classList.add("active");

        chooseMode(mode);
    });
});


