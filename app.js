
const defaultGame = {
    coins: 50,
    xp: 0,
    completed: [],
    seeds: {
        tulip: 0,
        sunflower: 0,
        rose: 0
    },
    plants: [],
    food: 3,
    happiness: 50
};

let game;

try {
    const saved = localStorage.getItem("englishGarden");
    game = saved ? JSON.parse(saved) : null;
} catch (error) {
    game = null;
}

if (!game || typeof game !== "object") {
    game = JSON.parse(JSON.stringify(defaultGame));
}

function saveGame() {
    localStorage.setItem("englishGarden", JSON.stringify(game));
    updateUI();
}

function updateUI() {
    const level = Math.floor(game.xp / 50) + 1;

    document.getElementById("coins").textContent = game.coins;
    document.getElementById("level").textContent = level;

    document.getElementById("home-coins").textContent = game.coins;
    document.getElementById("home-level").textContent = level;
    document.getElementById("home-completed").textContent =
        game.completed.length;

    const happiness = document.getElementById("pet-happiness");
    const food = document.getElementById("pet-food");

    if (happiness) happiness.textContent = game.happiness;
    if (food) food.textContent = game.food;
}

// CHUYỂN TRANG
function showPage(pageName) {
    document.querySelectorAll(".page").forEach(page => {
        page.classList.remove("active");
    });

    document.getElementById(pageName).classList.add("active");

    document.querySelectorAll(".nav-btn").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === pageName
        );
    });

    updateUI();
}

document.querySelectorAll(".nav-btn").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.page);
    });
});

document.querySelectorAll("[data-go]").forEach(button => {
    button.addEventListener("click", () => {
        showPage(button.dataset.go);
    });
});

// CHỌN LEVEL
const levelUnits = {
    A1: ["My Family", "My School", "Daily Routines"],
    A2: ["The Natural World", "Healthy Living", "Travel"],
    B1: ["Environment", "Technology", "Education"],
    B2: ["Global Issues", "Culture", "Sustainability"]
};

document.querySelectorAll(".level-card").forEach(button => {
    button.addEventListener("click", () => {
        const level = button.dataset.level;
        const area = document.getElementById("unit-area");

        area.innerHTML = `<h2>${level} – CHOOSE A UNIT</h2>`;

        levelUnits[level].forEach((unit, index) => {
            const item = document.createElement("button");
            item.className = "answer-btn";
            item.textContent = `📖 Unit ${index + 1}: ${unit}`;

            item.addEventListener("click", () => {
                alert("🌱 You selected: " + unit);
            });

            area.appendChild(item);
        });
    });
});

updateUI();
