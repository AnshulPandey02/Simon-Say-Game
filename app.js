let gameSeq = [];
let userSeq = [];

let btns = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

let h2 = document.querySelector("h2");

document.addEventListener("keypress", function () {
    if (started == false) {
        console.log("game is started");
        started = true;
        
        levelUp();
    }
});

function levelUp() {
    // Reset userSeq for the new level
    userSeq = []; 

    level++;
    h2.innerText = `Level ${level}`;

    // Fix: Use btns.length to include all colors
    let randIdx = Math.floor(Math.random() * btns.length);
    let randColor = btns[randIdx];
    let randBtn = document.querySelector(`.${randColor}`);
    
    gameSeq.push(randColor);
    console.log("Game Sequence:", gameSeq);

    gameFlash(randBtn);
}

// Pass the index of the last button pressed
function checkAns(idx) {
    // Check if the last button pressed by the user matches the game sequence
    if (userSeq[idx] === gameSeq[idx]) {
        console.log("Correct!");

        // If the user's sequence length matches the game's, they've completed the level
        if (userSeq.length === gameSeq.length) {
            console.log("Level Complete! Moving to next level...");
            setTimeout(levelUp, 1000); // Wait 1 second before starting the next level
        }
    } else {
        // Incorrect answer: Game Over
        h2.innerHTML = `Game Over!Your score was <b>${level}</b> <br>Press any key to start.`;
        document.body.style.backgroundColor = "red";
        setTimeout(() => {
            document.body.style.backgroundColor = "white";
        }, 150);
        resetGame();
    }
}

// Keep only this one, correct btnPress function
function btnPress() {
    let btn = this;
    userFlash(btn);

    userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    // Call checkAns with the index of the last button pressed
    checkAns(userSeq.length - 1);
}

function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
}

let allBtns = document.querySelectorAll(".btn");
for (btn of allBtns) {
    btn.addEventListener("click", btnPress);
}

// New function to reset all game variables
function resetGame() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}



