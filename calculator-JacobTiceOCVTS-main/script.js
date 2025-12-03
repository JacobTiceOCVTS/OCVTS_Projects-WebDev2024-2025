// variables
let num1 = '';
let num2 = '';
let operator = '';
let outputStr = `${num1} ${operator} ${num2}`
let answer = null;

/********************** addition function  *********************/
function add(num1, num2) {
return parseInt(num1) + parseInt(num2);
}

/********************** subtraction function  *********************/
function subtract(num1, num2) {
    return parseInt(num1) - parseInt(num2);}

/********************** multiplication function  *********************/
function multiply(num1, num2) {
    return parseInt(num1) * parseInt(num2);}

/********************** division function  *********************/
function divide(num1, num2) {
    return parseInt(num1) / parseInt(num2);}

/********************** clear function  *********************/
function clear() {
num1 = '';
num2 = '';
operator = '';
}

/********************** calculate function  *********************/
function calculate(num1, num2) {
return answer;
}

function setnums(btnnum){
if (operator == '') {
    num1 += document.getElementById(btnnum).innerHTML;
} else {
    num2 += document.getElementById(btnnum).innerHTML;
}
display()
}

function display() {
    outputStr = `${num1} ${operator} ${num2}`
    document.getElementById('output').innerHTML = outputStr;
}

function displayAnswer() {
    switch (operator){
        case '+':
            document.getElementById('output').innerHTML = add(num1, num2);
            break;
        case '-':
            document.getElementById('output').innerHTML = subtract(num1, num2);
            break;
        case 'x':
            document.getElementById('output').innerHTML = multiply(num1, num2);
            
            break;
        case '/':
            document.getElementById('output').innerHTML = divide(num1, num2);
             
            break;
    }
    clear()
    num1 = document.getElementById('output').innerHTML
}

document.getElementById("One").addEventListener('click', function() { setnums('One') }) ;
document.getElementById("Two").addEventListener('click', function() { setnums('Two') });
document.getElementById("Three").addEventListener('click', function() { setnums('Three') });
document.getElementById("Four").addEventListener('click', function() { setnums('Four') });
document.getElementById("Five").addEventListener('click', function() { setnums('Five') });
document.getElementById("Six").addEventListener('click', function() { setnums('Six') });
document.getElementById("Seven").addEventListener('click', function() { setnums('Seven') });
document.getElementById("Eight").addEventListener('click', function() { setnums('Eight') });
document.getElementById("Nine").addEventListener('click', function() { setnums('Nine') });
document.getElementById("Zero").addEventListener('click', function() { setnums('Zero') });
document.getElementById("Plus").addEventListener('click', function() { operator = '+'; display() });
document.getElementById("Minus").addEventListener('click', function() { operator = '-'; display() });
document.getElementById("Multiply").addEventListener('click', function() { operator = 'x'; display() });
document.getElementById("Divide").addEventListener('click', function() { operator = '/'; display() });
document.getElementById("Clear").addEventListener('click', function(){ clear(); display();});



document.getElementById("Equals").addEventListener('click', displayAnswer);



//  event listeners
// document.getElementById("One").addEventListener('click', function(){
//     if (operator == 'plus') {
//         num1 = document.getElementById('One').innerHTML;
//         document.getElementById("output").innerHTML = num1
//     } else {
//         num2 = document.getElementById('One').innerHTML;
//         document.getElementById("output").innerHTML = num2
//     }
// })
// document.getElementById("Two").addEventListener('click', function(){
//     if (operator == 'plus') {
//         num1 = document.getElementById('Two').innerHTML;
//         document.getElementById("output").innerHTML = num1
//     } else {
//         num2 = document.getElementById('Two').innerHTML;
//         document.getElementById("output").innerHTML = num2
//     }
// })