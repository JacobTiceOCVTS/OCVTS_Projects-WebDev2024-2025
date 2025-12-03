// Variables
let playerRoll1 = 6;
let playerRoll2 = 6;
let computerRoll1 = 6;
let computerRoll2 = 6;
let playerSum = 1;
let computerSum = 1;
let computerWL = 0;
let playerWL = 0;
let Pscore = 0
let Cscore = 0

// rand function gets a random number between 1-6 and returns it whenever called
function rand() {
    //math.random gets a random number between 0 and 1 excluding 1 including 0, which is then multiplied by 6, and rounded down. Finally its increased by one to change it from 0-5 to 1-6
    return Math.floor(Math.random()*6)+1
}

// Sets the variable playerWL to the correct value based of user sum
    function determineWinner() {
        if (computerSum > playerSum) { //if the computerSum is greater, computer wins, so playerWL is set to loser
            playerWL = 'Loser';
        } else if (computerSum < playerSum) { // The other condition is if the computer has less, then the player would be the winner
            playerWL = 'Winner'
        } else { //the only other condition is a Tie so theres no If statement needed
            playerWL = 'Tie'
        }
    }



/*********** function to generate random dice rolls ***************/
// sets each dice roll variable to a random value from the rand() function
function rollDice() {
playerRoll1 = rand();
playerRoll2 = rand();
computerRoll1 = rand();
computerRoll2 = rand();
}


/*********** function to calculate the result, determine winner, and update the score ***************/
// Sets the variables of player or computer sum to the sum of each player/computer dice rolls
function calculateScore() {
    playerSum = playerRoll1 + playerRoll2;
    computerSum = computerRoll1 + computerRoll2;
}



/*********** function to display the current roll and scores ***************/
// displays every variable to the correct HTML element by ID
function displayResults() {
//document.getElementbyID targets an html element by ID then targets the actual HTML text inside the tags of that element.
document.getElementById("playerRoll1").innerHTML = playerRoll1;
document.getElementById("playerRoll2").innerHTML = playerRoll2;
document.getElementById("playerSum").innerHTML = playerSum;
document.getElementById("computerRoll1").innerHTML = computerRoll1;
document.getElementById("computerRoll2").innerHTML = computerRoll2;
document.getElementById("computerSum").innerHTML = computerSum;
document.getElementById("playerWL").innerHTML = playerWL;
document.getElementById("computerWL").innerHTML = computerWL;
document.getElementById("Pscore").innerHTML = Pscore;
document.getElementById("Cscore").innerHTML = Cscore;
}

// runs each function and some additional logic
function playGame(){
rollDice();
calculateScore();
determineWinner();

// sets computerWL to the opposite of playerWL to define each players condition(Win or Lose)
if (playerWL == 'Winner') { // if the player is equal to winner the computer must be opposite, so we add a Pscore
    computerWL = 'Loser';
    Pscore++;
} else if (playerWL == 'Loser') { // if the player is not the winner the computer must be so we add one to Cscore
    computerWL = 'Winner'
    Cscore++;
} else {
    computerWL = 'Tie' // if its a tie then no one gets score
}

displayResults();
}
// listens for events of the button being clicked
document.getElementById("rollButton").addEventListener("click", playGame);