
function updatePet() {
    document.getElementById("pet-happiness").textContent =
        game.happiness;

    document.getElementById("pet-food").textContent =
        game.food;

    document.getElementById("pet-emoji").textContent = "🐱";
}

function feedPet() {
    if (game.food <= 0) {
        document.getElementById("pet-message").textContent =
            "Mochi is hungry! Buy some food first.";
        return;
    }

    game.food--;

    game.happiness = Math.min(
        100,
        game.happiness + 15
    );

    document.getElementById("pet-message").textContent =
        "💚 Mochi is happy! Thank you!";

    saveGame();
    updatePet();
}

function buyFood() {
    if (game.coins < 5) {
        alert("Not enough coins!");
        return;
    }

    game.coins -= 5;
    game.food++;

    saveGame();
    updatePet();

    document.getElementById("pet-message").textContent =
        "🍖 You bought food for Mochi!";
}

document.getElementById("feed-pet").addEventListener(
    "click",
    feedPet
);

document.getElementById("buy-food").addEventListener(
    "click",
    buyFood
);

updatePet();
