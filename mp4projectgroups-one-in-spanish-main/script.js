let hand0 = {
    name:"hand0",
    cards:[],
};
let hand1 = {
    name:"hand1",
    cards:[],
};
let hand2 = {
    name:"hand2",
    cards:[],
};
let hand3 = {
    name:"hand3",
    cards:[],
};
let play = {
    name:"play",
    cards:[]
};

let deck = {
    name:"deck",
    cards:[]
};

let handArray = [hand0, hand1, hand2, hand3];
let currentColor;
let currentPlayer;
let reversed;
let index;
let winner;

// Optional Rules
let stacking;
let drawTilPlay;
let forcePlay;
let sevenZero;
let jumpIns;

const newCardDebug = false;
const handDebug = false;
const deckDebug = false;
const playDebug = true;
const hoverDebug = true;

class Card {
    constructor(color, value, id) {
        // for special cards they will be given a value of 10-13 depending on the card
        // 10 = skip
        // 11 = reverse
        // 12 = +2
        // 13 = wild
        // 14 = +4
        this.color = color;
        this.value = value;
        this.id = id;

        const cardDiv = document.createElement('div');
        cardDiv.id = id;
        cardDiv.classList.add('cards')
        cardDiv.classList.add('stacked')
        cardDiv.style.backgroundColor = "var(--mainbg)";
        
        const cardtop = document.createElement('div');
        const cardmid = document.createElement('div');
        const cardnum = document.createElement('div');
        const cardbot = document.createElement('div');

        this.top = cardtop;
        this.mid = cardmid;
        this.num = cardnum;
        this.bot = cardbot;

        cardmid.classList.add('cardmid');
        cardnum.classList.add('cardnum');
        cardnum.classList.add('stacked');
        cardmid.classList.add('stacked');

        this.num.innerHTML = "ONE";

        cardDiv.appendChild(cardtop);
        cardDiv.appendChild(cardmid);
        cardDiv.appendChild(cardnum);
        cardDiv.appendChild(cardbot);

        this.div = cardDiv;
        
    }

    info() {
        return `Color:${this.color}, Value:${this.value}`;
    }

    addToDeckObj() {
        deck.cards.push(this);
        this.hand = deck;

    }

    addCardElementToDeck() {
        document.getElementById("deckCards").appendChild(this.div);
        this.div.classList.add("stacked");
    }
}

function initialize() {
    const colors = ['red', 'yellow', 'blue', 'green'];
    index = 1;
    for (let i = 0; i<4;i++) {
        const newCard = new Card(colors[i], 0, index);
        if (newCardDebug) {
            console.log(newCard.info())
        }
        index++;
        newCard.addToDeckObj();
    }
    for (let z = 0; z<2;z++) {
        for (let i = 0; i<4;i++) {
            for (let j = 1; j<=12;j++) {
                const newCard = new Card(colors[i], j, index);
                if (newCardDebug) {
                    console.log(newCard.info())
                }
                index++
                newCard.addToDeckObj();
            }
        }
        for (let i = 0; i<4;i++) {
            if (z == 0) {
                const newCard = new Card('wild', 13, index);
                if (newCardDebug) {
                    console.log(newCard.info())
                }
                index++
                newCard.addToDeckObj();
            } else {
                const newCard = new Card('wild', 14, index);
                if (newCardDebug) {
                    console.log(newCard.info())
                }
                index++
                newCard.addToDeckObj();
            }
        }
        document.getElementById('hand0').style.borderColor = `var(--accent)`
    }

    document.getElementById("deck").addEventListener("click", function(){drawCard(handArray[currentPlayer])});

    currentPlayer = 0;
    
    shuffle();
    deck.cards.forEach(card => {
        card.addCardElementToDeck();
    })
    for (let i = 0; i<7;i++) {
        drawCard(hand0, undefined, true);
        drawCard(hand1, undefined, true);
        drawCard(hand2, undefined, true);
        drawCard(hand3, undefined, true);
    }
    playCard(deck.cards[deck.cards.length - 1], deck, true)
    if (handDebug) {
        console.log("Hand 0: ", hand0);
        console.log("Hand 1: ", hand1);
        console.log("Hand 2: ", hand2);
        console.log("Hand 3: ", hand3);
    }
   
    
    // Optional Rules
    stacking = false;
    drawTilPlay = false;
    forcePlay = false;
    sevenZero = false;
    jumpIns = false;

    reversed = false;
    winner = false;
}

function nextTurn(player = 0){
    reversed ? currentPlayer += 3 : currentPlayer++;
    if (player) {
        currentPlayer = player - 1;
    }
    currentPlayer > 3 ? currentPlayer %= 4 : currentPlayer;
    handArray.forEach(hand => {
        if (hand.name.substr(4,1) == (currentPlayer)) {
            document.getElementById(hand.name).style.borderColor = `var(--accent)`
        } else {
            document.getElementById(hand.name).style.borderColor = `var(--secbg)`
        }
    })
}

function drawCard(hand, card = deck.cards[deck.cards.length-1], cheating = false) {
    if (winner) return;
    deck.cards.splice(deck.cards.indexOf(card), 1);
    hand.cards.push(card);
    card.hand = hand;

    card.div.addEventListener("mouseover", () => cardHover(card));
    card.div.addEventListener("mouseup", () => playCheck(card));
    
    document.getElementById("deckCards").removeChild(card.div);
    document.getElementById(hand.name + "Cards").appendChild(card.div);

    display(card, hand)

    if (handDebug) {
        console.log("New card drawn: ", hand);
        console.log("carddiv:")
        console.log(card.div)
    }
    if (deck.length < 1) {
        console.log("No more cards in the deck.");
    }
    if (drawTilPlay) {
        if (!playCheck(card)) {
            drawCard(hand)
        } else {
            cheating ? null : nextTurn();
        }
    } else {
    cheating ? null : nextTurn();
    }
}

function shuffle() {
    let remaining = deck.cards.length;
    let temp;
    let index;

    // While there remain elements to shuffle…
    while (remaining) {

        // Pick a remaining element…
        index = Math.floor(Math.random() * remaining--);

        // And swap it with the current element.
        temp = deck.cards[remaining];
        deck.cards[remaining] = deck.cards[index];
        deck.cards[index] = temp;
    }
    if (deckDebug) {console.log(deck);}
}

function playCheck(card, testing = false) {
    if (winner) return
    if ((currentPlayer % 4) != card.hand.name.substr(4, 1)) {
        return;
    }
    lastCard = play.cards[play.cards.length - 1];
    playDebug ? console.log(lastCard) : null;
    if (card.hand != "deck") {
        if (card.value == lastCard.value || card.color == lastCard.color || card.color == "wild") {
            if (testing) return true;
            playCard(card, card.hand);
        } else if (card.color == currentColor) {
            if (testing) return true;
            playCard(card, card.hand);
            currentColor = null;
        }
    }
    if (testing) return false;
}

function playCard(card, hand, cheating = false) {
    console.log(hand.cards)
    hand.cards.splice(hand.cards.indexOf(card), 1);
    play.cards.push(card);
    card.hand = play;

    

    if (card.color == "wild") {
        currentColor = prompt("Type your color: ('red', 'yellow', 'blue', 'green')");   
    }
    
    if (card.value > 9) {
        switch(card.value) {
            case 10:
                cheating ? null : nextTurn();
                break;
            case 11:
                reversed = !reversed;
                break;
            case 13:
                //wild, matter of color
                break;
            default:
                let nextPlayer;
                reversed ?  nextPlayer = handArray[currentPlayer-1] : nextPlayer = handArray[currentPlayer+1];
                for (let i = 0; i < card.value-10;i++){
                    drawCard(nextPlayer, undefined, true);
                }
                nextTurn()
        }
    }

    cheating ? null : nextTurn();

    console.log(hand.cards)

    document.getElementById(hand.name + "Cards").removeChild(card.div);
    document.getElementById("playCards").appendChild(card.div);

    display(card, hand);

    card.div.classList.add('stacked');
    card.div.style.left = "4%";
    card.div.style.zIndex = play.cards.length;

    if (hand.cards.length <= 0) {
        winner = hand
        alert(`Player ${hand.name.substr(4, 1)} wins!`)
        setTimeout(reset, 5000);
    }

    if (handDebug) {
        console.log("Card played: ", card);
        console.log("Play pile: ", play);
    }
}

function reset() {
    handArray.forEach(hand => {
        hand.cards = [];
    })
    deck.cards = [];
    play.cards = [];
    winner = false;
    currentColor = false;

    initialize()
}

function display(card, hand) {
    card.div.classList.remove('stacked')
    card.div.style.backgroundColor = card.color;
    if (card.color == "wild") {
        card.div.style.backgroundColor = "black";
        const img = document.createElement("img");
        img.src = "wild background.png"
    }
    
    let cardSymbol;
    if (card.value < 10) {
        cardSymbol = card.value;
    } else {
        switch(card.value) {
            case 10:
                cardSymbol = '<i class="fa-solid fa-ban"></i>'
                break;
            case 11:
                cardSymbol = '<i class="fa-solid fa-rotate"></i>'
                break;
            case 13:
                cardSymbol = '<img src="wild background.png">';
                break;
            // case -1:
            default: 
                cardSymbol = `+${card.value-10}`;
        }
    }
    card.top.innerHTML = cardSymbol;
    card.num.innerHTML = cardSymbol;
    card.bot.innerHTML = cardSymbol;

    if (card.value == 6 || card.value == 9) {
        card.top.style.textDecoration = "underline";
        card.num.style.textDecoration = "underline";
        card.bot.style.textDecoration = "underline";
    }
    
    card.top.classList.add('cardtop');
    card.mid.classList.remove('stacked');
    card.num.classList.remove('stacked');
    card.bot.classList.add('cardbot');
    // card.div.style.zIndex = hand.cards.findIndex(cd => cd.id == card.id).toString();
    if (hand != deck) {
        hand.cards.forEach(card => {
            // let offset = hand.cards.length >= 0 ? (hand.cards.length-7) : 0;
            // offset = offset > 3 ? 4+((hand.cards.length-11)*0.2) : offset;
            // offset = hand.cards.length-7 > 14 ? 5.5 : offset;
            // card.div.style.marginRight = `calc( -44% + ${offset}% )`
            let index = hand.cards.findIndex(cd => cd == card);
            card.div.style.left = hand.cards.length >= 5 ? `calc(7.5% * ${index})` : `calc(12% * ${index})`;
        });
        document.getElementById(hand.name + "Cards").style.minWidth = `max(calc(10% * ${hand.cards.length}), 30%)`;
        // document.getElementById(hand.name + "Cards").style.minWidth = hand.cards.length >= 4 ? `calc(10% * ${hand.cards.length})` : "30%";
    }
    

}

function cardHover(card) {
    // put hover effect here
    // figure out parameters for this
    hoverDebug ? console.log(`Hovered Card: ${card.color} ${card.value}, ${card.hand.name}, Id:${card.id}`) : null;
}

initialize()

function cheat(value, color, hand, amount = 1) {
    for (let i=0; i < amount; i++) {
    const newCard = new Card(color, value, index);
    index++
    newCard.addToDeckObj();
    newCard.addCardElementToDeck();

    drawCard(hand, newCard, true);}