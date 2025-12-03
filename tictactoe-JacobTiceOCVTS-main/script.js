// Variables
let currentPlayer = 'x';
let winner = '';
let turnCounter = 0;
//array of each win condition
let classArray = ['col1', 'col2', 'col3', 'row1', 'row2', 'row3', 'dia1', 'dia2'];
let P1Score = 0;
let P2Score = 0;
let caneArray = [];
let wreathArray = [];

cursor() // runs displaying cursor function
/********************* Function handles the player input and places mark on board. This may be completed as more than one function if you choose ********************************/
function playerMove(imgNum) { //Handles player movement
if (winner == '') {
   //makes she the space is empty
   if (document.getElementById(imgNum).src == '' || document.getElementById(imgNum).src == 'https://cautious-yodel-5gxjqjp96p66c76jq-5501.app.github.dev/transparent.png'){
      //places either player img
   if (currentPlayer == 'x') {
      document.getElementById(imgNum).src = "cane.png"; //using .src to change image src attribute
   } else {
      document.getElementById(imgNum).src = "wreath.png"
   }
   
 checkWinner() //checks winner each time played
 turnCounter++ // used for handling ties
 if (turnCounter >= 9 && winner == '') { //if 9 turns have gone by without a winner its a tie
   document.getElementById('winnerStatus').innerHTML = "It's a Tie!"
   setTimeout(resetGame, 4000)
   }
   //switches player
   if (currentPlayer == 'x') {
    currentPlayer = 'o';
   } else {
    currentPlayer = 'x';
      }
      cursor()
   }
   }
}

/********************* Function checks all rows, columns, and diagonals for three identical symbols ********************************/
function checkWinner() {
// using a for loop that lets a variable i iterate each time, i can access each element in 
for (let i =0; i<classArray.length; i++) {
  const elements = document.getElementsByClassName(classArray[i]); //shortens code by abreviating the document request as a variable
  if (elements[0].src != '' && elements[0].src != 'https://cautious-yodel-5gxjqjp96p66c76jq-5501.app.github.dev/transparent.png') { // checks if space is empty
  if (elements[0].src == elements[1].src && elements[0].src == elements[2].src){  // check if spaces are equal to each other
   winner = currentPlayer;
   
   drawLine(i) // draws the line based on the value of i which is the current win condition being checked for
   document.getElementById('winnerStatus').innerHTML = 'Player ' + winner.toUpperCase() + ' wins!' // updates text for winner
   
   if (currentPlayer == 'x') { //adds score for winner
      P1Score++
   } else {
      P2Score++
   }

   // displays scores
   document.getElementById('p1s').innerHTML = "P1's Score = " + P1Score
   document.getElementById('p2s').innerHTML = "P2's Score = " + P2Score

   // auto resets
   setTimeout(resetGame, 4000)
  }
  }
   }
}

/********************* Function resets the game board ********************************/
function resetGame() {
//resets the variables used in game
currentPlayer = 'x'; 
winner = '';
turnCounter = 0;
//sets the src for each image based on their id's using a for loop since each id is just a number
for (let i = 1; i<10; i++){
document.getElementById(i.toString()).setAttribute('src', 'transparent.png');
}
for (let i=0; i<8; i++){
   drawLine(i, 'hidden') //hides each line
}
cursor() //resets cursor display
}

// draws line based on two parameters, one for the correct line, and the other for whether to show or hide
function drawLine(lineNum, status = 'visible') {
   //switch statement to alternate between the lines
      switch(lineNum) {
         case 0:
            document.getElementById('l1').style.visibility = status;
         break;
         case 1:
            document.getElementById('l2').style.visibility = status;
         break;
         case 2:
            document.getElementById('l3').style.visibility = status;
         break;
         case 3:
            document.getElementById('l4').style.visibility = status;
         break;
         case 4:
            document.getElementById('l5').style.visibility = status;
         break;
         case 5:
            document.getElementById('l6').style.visibility = status;
         break;
         case 6:
            document.getElementById('l7').style.visibility = status;
         break;
         case 7:
            document.getElementById('l8').style.visibility = status;
         break;
         default:
            alert('default')
         break;
   }
}

//updates the cursur of the body using .style, worked with brendan to create this
function cursor() {

   if(currentPlayer == 'x'){
       document.getElementsByTagName("body")[0].style.cursor = "url('X cursor.png'), auto";
   }else{
       document.getElementsByTagName("body")[0].style.cursor = "url('O cursor.png'), auto";
   }
   }

   //event listeners for each image to run playerMove
document.getElementById('b1').addEventListener('click', function() { playerMove('1')});
document.getElementById('b2').addEventListener('click', function() { playerMove('2')});
document.getElementById('b3').addEventListener('click', function() { playerMove('3')});
document.getElementById('b4').addEventListener('click', function() { playerMove('4')});
document.getElementById('b5').addEventListener('click', function() { playerMove('5')});
document.getElementById('b6').addEventListener('click', function() { playerMove('6')});
document.getElementById('b7').addEventListener('click', function() { playerMove('7')});
document.getElementById('b8').addEventListener('click', function() { playerMove('8')});
document.getElementById('b9').addEventListener('click', function() { playerMove('9')});