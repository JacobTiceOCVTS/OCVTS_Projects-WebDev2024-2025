// variables
let pChoice;
let cChoice;
let Winner;
let p1S=0;
let p2S=0;


function resetGame() { // sets varaibles to empty strings, clears images with transparent image
    p1S='' 
    p2S=''
    document.getElementById('pChoiceImg').src = 'images/transparent.png'
    document.getElementById('cChoiceImg').src = 'images/transparent.png'
    document.getElementById('Winner').innerHTML = ''
    document.getElementById('p1S').innerHTML = p1S
    document.getElementById('p2S').innerHTML = p2S
}

function getComputerChoice() {
    switch(Math.floor(Math.random()*3)){ //creates a random number betwee 0 and 2 using Math methods, which is checked against a switch statement that assigns the computers choice based on the number.
        case 0: // if the random number is 0, 1, or 2, it will evaluate to rock, paper, or scissors respectively.
            cChoice = 'rock'
            break;
        case 1:
            cChoice = 'paper'
            break;
        case 2:
            cChoice = 'scissors'
            break; 
    }
}

function determineWinner() {
    if (pChoice == cChoice) { // if the choices are equal its a tie
        Winner = 'Tie'
    } else {
    switch(pChoice){ //else use a switch to check each case of pchoice
        case 'rock':
            if (cChoice == 'paper') { // if cChoice beats pChoice for this case, it declares the cpu the winner, else the player must have won since we already checked for a tie
                Winner = 'Computer'
            } else {
                Winner = 'Player'
            }
            break;
        case 'paper':
            if (cChoice == 'scissors') {
                Winner = 'Computer'
            } else {
                Winner = 'Player'
            }
            break;
        case 'scissors':
            if (cChoice == 'rock') {
                    Winner = 'Computer'
            } else {
                    Winner = 'Player'
            }
            break;
    }
    }
}

function changeImg(){
    // creates 2 variables to enable the use of shorthand
    let pImg = document.getElementById('pChoiceImg'); 
    let cImg = document.getElementById('cChoiceImg');
    switch(pChoice) { //decides what the src of pImg should be based of the value of pChoice using a switch
        case 'rock':
            pImg.src = 'images/rock.png'
            break;
        case 'paper':
            pImg.src = 'images/paper.png'
            break;
        case 'scissors':
            pImg.src = 'images/scissors.png'
            break;
    }
    switch(cChoice) { //this does the same as the last switch but for cChoice and cImg
        case 'rock':
            cImg.src = 'images/rock.png'
            break;
        case 'paper':
            cImg.src = 'images/paper.png'
            break;
        case 'scissors':
            cImg.src = 'images/scissors.png'
            break;
    }
}

function getPlayerChoice(input) { //takes the parameter of the button pressed (rock, paper, scissor) when run
    pChoice = input; // sets the value of pChoice to be the value of input, the parameters are passed identically through this function as well as in the computer choice function so this works
    getComputerChoice() //gets cpu choice which will define cChoice
    changeImg() //displays the images based on each choice now that each choice variable is defined
    determineWinner() // determines the winner and sets it to thw Winner variable
    if (Winner == 'Computer'){ // this if statement is a combination of displayed who won, as well as updated and displaying the scores for each side since these both rely on the value of the Winner variable its easiest to combine them
        document.getElementById('Winner').innerHTML = '<'
        p2S++
        document.getElementById('p2S').innerHTML = p2S
    } else if (Winner == 'Player'){
        document.getElementById('Winner').innerHTML = '>'
        p1S++
        document.getElementById('p1S').innerHTML = p1S
    } else {
        document.getElementById('Winner').innerHTML = '=' // if neither above condition is true, it must be a tie so it defaults to this else statement
    }
}