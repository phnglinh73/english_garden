

const seedTypes = {
    tulip: { name: "Tulip", emoji: "🌷", price: 10 },
    sunflower: { name: "Sunflower", emoji: "🌻", price: 15 },
    rose: { name: "Rose", emoji: "🌹", price: 20 }
};

let selectedSeed = null;

function buySeed(type) {
    const seed = seedTypes[type];

    if (game.coins < seed.price) {
        alert("Not enough coins! Complete more lessons.");
        return;
    }

    game.coins -= seed.price;
    game.seeds[type]++;

    saveGame();
    renderSeeds();

    alert("🌱 You bought " + seed.name + " seeds!");
}

document.querySelectorAll(".buy-seed").forEach(button => {
    button.addEventListener("click", () => {
        buySeed(button.dataset.seed);
    });
});

function renderSeeds() {
    const inventory = document.getElementById("seed-inventory");
    inventory.innerHTML = "";

    Object.keys(seedTypes).forEach(type => {
        const seed = seedTypes[type];

        const button = document.createElement("button");
        button.className = "answer-btn";

        button.textContent =
            `${seed.emoji} ${seed.name}: ${game.seeds[type]} seeds – SELECT`;

        button.addEventListener("click", () => {
            if (game.seeds[type] <= 0) {
                alert("You need to buy seeds first!");
                return;
            }

            selectedSeed = type;

            inventory.querySelectorAll("button").forEach(item => {
                item.style.background = "";
            });

            button.style.background = "#b8d28e";
        });

        inventory.appendChild(button);
    });
}

function renderFarm() {
    const farm = document.getElementById("farm-grid");
    farm.innerHTML = "";

    for (let i = 0; i < 9; i++) {
        const plant = game.plants[i];

        const plot = document.createElement("button");
        plot.className = "farm-plot";

        if (!plant) {
            plot.innerHTML = "🟫<small>Empty soil</small>";

            plot.addEventListener("click", () => {
                plantSeed(i);
            });
        } else {
            const ready = Date.now() - plant.time >= 15000;

            if (ready) {
                plot.innerHTML =
                    seedTypes[plant.type].emoji +
                    "<small>Harvest!</small>";

                plot.addEventListener("click", () => {
                    harvestPlant(i);
                });
            } else {
                plot.innerHTML = "🌱<small>Growing...</small>";
            }
        }

        farm.appendChild(plot);
    }
}

function plantSeed(index) {
    if (!selectedSeed) {
        alert("Choose a seed first!");
        return;
    }

    if (!game.seeds[selectedSeed]) {
        alert("You don't have this seed!");
        return;
    }

    game.seeds[selectedSeed]--;

    game.plants[index] = {
        type: selectedSeed,
        time: Date.now()
    };

    selectedSeed = null;

    saveGame();
    renderSeeds();
    renderFarm();
}

function harvestPlant(index) {
    const plant = game.plants[index];

    if (!plant || Date.now() - plant.time < 15000) {
        return;
    }

    game.coins += 8;
    game.xp += 5;

    game.plants[index] = null;

    saveGame();
    renderFarm();

    alert("🌻 Harvest complete! +8 coins!");
}

function refreshFarm() {
    renderSeeds();
    renderFarm();
}

refreshFarm();
