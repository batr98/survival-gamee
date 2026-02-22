let health = 100;
let energy = 100;

function UpdateStats() {
    document.getElementById("health").textContent = health;
    document.getElementById("energy").textContent = energy;
}

function choice(option) {
    const story = document.getElementById("story");

    if (option === 1) {
        story.innerHTML = "<p>You found berries and ate a few.</p>";
        energy += 10;
        health += 5;
    }

    if (option === 2) {
        story.innerHTML = "<p>You made a fire and warmed up.</p>";
        energy -= 10;
        health += 10;
    }

    if (option === 3) {
        story.innerHTML = "<p>You got lost and wasted your energy.</p>";
        energy -= 20;
        health -= 15;
    }

    checkGame();
    UpdateStats();
}

function checkGame() {
    if (health <= 0 || energy <= 0) {
        document.getElementById("story").innerHTML = "<h2>Ты не выжил...</h2>";
        document.querySelector(".choices").style.display = "none";
        document.getElementById("restart").style.display = "block";
    }
}

function restartGame() {
    health = 100;
    energy = 100;

    document.querySelector(".choices").style.display = "block";
    document.getElementById("restart").style.display = "none";
    document.getElementById("story").innerHTML =
        "<p>Ты снова в лесу после крушения. Что будешь делать?</p>";

    UpdateStats();
}