<!DOCTYPE html>
<html>
    <head>
        <!-- Set character encoding and viewport for responsive design -->
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>One in Spanish</title>
        <!-- Link to external CSS files for styling -->
        <link rel="stylesheet" href="menu.css">
        <link rel="stylesheet" href="style.css">
        <!-- Import fonts from google -->
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap" rel="stylesheet">
    </head>
    <body>
        <header>
            <h2>One in Spanish</h2>
            <nav>
                <a href="index.php"><h2>Menu</h2></a>
                <a href="game.php"><h2>Game</h2></a>
                <a href="options.php"><h2>Options</h2></a>
            </nav>
        </header>
        <main>
            <h2 id=title>Tutorial</h2>
            <div id="tutorialBody">
                <!-- Cards explanation -->
                <div id=cardBox>
                    <h3 id="cards">Cards</h3>
                    <dl id = "cardsList">
                        <dt>Numbers:</dt>
                        <dd><p>
                            Each card has a number value, from 0-9 for normal cards, and plus cards have 2 and 4. Cards can be valid to play if their value matches the value of the last played card.
                        </p></dd>
                        <dt>Colors:</dt>
                        <dd><p>
                            Each card can have 1 of 4 colors, red, green, blue, or yellow. Cards can be valid to play if their color matches the color of the last played card.
                        </p></dd>
                        <br>
                        <dt>Reverse:</dt>
                        <dd><p>
                            Reverse cards, denoted by the symbol with two arrows, switch the order of play between clockwise and counter-clockwise. This is effective immediately.
                        </p></dd>
                        <br>
                        <dt>Skip:</dt>
                        <dd><p>
                            Skip cards skip the next person in the rotation order, which is dependent on the direction of play.
                        </p></dd>
                        <br>
                        <dt>Plus:</dt>
                        <dd><p>
                            Plus cards contain a plus before their number values, these cards will force the next player to draw as many cards as the value and forfeit their turn.
                        </p></dd>
                        <br>
                        <dt>Wild:</dt>
                        <dd><p>
                            Cards can also be wild instead of having a color, meaning the person playing the card can set the cards color until it is shuffled.
                        </p></dd>
                    </dl>
                </div>
                <!-- How to win explanation -->
                <div id=winBox>
                    <h3 id="howWin">How to Win:</h3>
                    <div id="howToWin">
                        To win in One in Spanish, you must play all of your cards. The first player to have no cards remaining is the winner. However before you play your second to last card you must shout Uno, to let the other players know you only have one card left. Upon playing the last card the player will win and the game will reset after 5 seconds.
                    </div>
                </div>
                <!-- Game options explanation -->
                <div id=optionBox>
                    <h3 id="options">Options:</h3>
                    <dl id="optionsList">
                        <dt>Stacking:</dt>
                        <dd><p>
                            Stacking allows plus cards of the same number value to stack, adding each time until the first player who cannot play an additional plus card, forcing them to draw the sum of previous plus cards.
                        </p></dd>
                        <dt>Draw Until Play:</dt>
                        <dd><p>
                            When a player draws either by choice or by force, they must continue drawing until they draw a valid and playable card according to the last card played.
                        </p></dd>
                        <dt>Force Play:</dt>
                        <dd><p>
                            A player with a playable card in their hand they cannot draw voluntarily, and must play from hand.
                        </p></dd>
                        <dt>Seven-Zero:</dt>
                        <dd><p>
                            When a card with value of seven or zero is played, a special effect occurs. If a seven is played, the player may choose another person to trade hands with. If a zero is played, each player passes their hand to the next person in the current rotation order.
                        </p></dd>
                        <dt>Jump-Ins:</dt>
                        <dd><p>
                            If when a card is played, you have an identical card(same color AND number) you may break turn order to play the card, play resumes with the next player after you in turn order.
                        </p></dd>
                    </dl>
                </div>
            </div>
        </main>
        <script src="script.js"></script>
    </body>
</html>