const userScoreDisplay = document.getElementById("userscore");
const computerScoreDisplay = document.getElementById("computerscore");
let userScore = 0;
let computerScore = 0;
const resultMessage = document.getElementById("message");
const choices = document.querySelectorAll(".choice");

const capitalize = (word) => word.charAt(0).toUpperCase() + word.slice(1);

const getComputerChoice = () => {
    const options = ["rock", "paper", "scissor"];
    const randomIndex = Math.floor(Math.random() * options.length);
    return options[randomIndex];
};

const playGame = (userChoice) => {
    const computerChoice = getComputerChoice();

    if (userChoice === computerChoice) {
        resultMessage.textContent = `It's a tie! Both chose ${userChoice}.`;
    } else if ((userChoice === "rock" && computerChoice === "scissor") ||
               (userChoice === "paper" && computerChoice === "rock") ||
               (userChoice === "scissor" && computerChoice === "paper")) {
        userScore += 1;
        userScoreDisplay.textContent = `Score: ${userScore}`;
        resultMessage.textContent = `You win! ${capitalize(userChoice)} beats ${computerChoice}.`;
    } else {
        computerScore += 1;
        computerScoreDisplay.textContent = `Score: ${computerScore}`;
        resultMessage.textContent = `Computer wins! ${capitalize(computerChoice)} beats ${userChoice}.`;
    }
};

choices.forEach((choice) => {
    choice.addEventListener("click", () => {
        const userChoice = choice.getAttribute("id");
        playGame(userChoice);
    });
});