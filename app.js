let plScore = 0;
let compScore = 0;

let playerScore = document.querySelector("#playerScore");
let computerScore = document.querySelector("#computerScore");

const choices = document.querySelectorAll(".choice");

let msg = document.querySelector("#msg");

let resetBtn = document.querySelector("#reset");


resetBtn.addEventListener("click",() => {
    userWin = false;
    plScore = 0;
    compScore = 0;

    msg.innerText = "Play your move!";
    msg.style.backgroundColor = "#001d3d";

    playerScore.innerText = "0";
    computerScore.innerText = "0";
})

const randomSelect = () => {
    const ids = ["rock", "paper", "scissors"];
    const index = Math.floor(Math.random() * 3); //Math.random() selects a value between 0 and 1
    const compSelect = ids[index];
    console.log("Computer has chosen", compSelect);
    return compSelect;
}

const draw = (playerChoice) => {
    msg.innerText = `It's a draw! Both players chose ${playerChoice}!`;
    msg.style.backgroundColor = "#e09c09";
}

const showWinner = (userWin, playerChoice, computerChoice) => {
    if(userWin)
    {
        plScore++;
        msg.innerText = `You won! Your ${playerChoice} defeats computer's ${computerChoice}!`;
        msg.style.backgroundColor = "green";
        playerScore.innerText = plScore;
    }
    else{
        compScore++;
        msg.innerText = `You lost! Computer's ${computerChoice} defeats your ${playerChoice}!`;
        msg.style.backgroundColor = "red";
        computerScore.innerText = compScore;
    }
}

choices.forEach((choice) => {
    console.log(choice);
    choice.addEventListener("click",() => {
        const playerChoice = choice.getAttribute("id");
        console.log(playerChoice);

        const computerChoice = randomSelect();
        console.log(computerChoice);

        if(playerChoice === computerChoice){
            draw(playerChoice);
        }else 
            {
                let userWin = false;
                if (playerChoice === "rock"){
                    userWin = computerChoice === "paper" ? false : true;
                }else if (playerChoice === "paper"){
                    userWin = computerChoice === "scissors" ? false : true;
                }else {
                    userWin = computerChoice === "rock" ? false : true;
                }
                
                showWinner(userWin, playerChoice, computerChoice);
            }
    })
})
