<!DOCTYPE html>
<html>
    <head>
        <!-- Set character encoding and viewport for responsive design -->
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>One in Spanish</title>
        <!-- Link to CSS files -->
        <link rel="stylesheet" href="menu.css">
        <link rel="stylesheet" href="style.css">
        <!-- link to fonts from google -->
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
                <a href="tutorial.php"><h2>Tutorial</h2></a>
            </nav>
        </header>
        <main>
            <!-- Blur overlay for WIP -->
            <div id=blur>
            <div id="optionsBox">
                <!-- Options table for game settings -->
                <table>
                    <tr>
                        <td class="optionIco"></td>
                        <td class="optionDesc">Stacking: Plus(+) cards of the same number may stack</td>
                        <td class="optionToggle">
                            <input type="checkbox">
                        </td>
                    </tr>
                    <tr>
                        <td class="optionIco"></td>
                        <td class="optionDesc">Draw until play: If someone begins drawing they must continue until they get a playable card and then also play the drawn card</td>
                        <td class="optionToggle">
                            <input type="checkbox">
                        </td>
                    </tr>
                    <tr>
                        <td class="optionIco"></td>
                        <td class="optionDesc">Force Play: If someone has a playable card they must play it and do not have the option to voluntarily draw cards</td>
                        <td class="optionToggle">
                            <input type="checkbox">
                        </td>
                    </tr>
                    <tr>
                        <td class="optionIco"></td>
                        <td class="optionDesc">Seven-Zero: If a 7 card is played, the person playing must choose one player to swap their hand with. If a 0 card is played, each player must pass their hand to the next person in the current rotation.</td>
                        <td class="optionToggle">
                            <input type="checkbox">
                        </td>
                    </tr>
                    <tr>
                        <td class="optionIco"></td>
                        <td class="optionDesc">Jump-Ins: A jump in can occur whenever a card is played and any player has an identical card(color and number) the player can choose to play that card and the game continues as if it was their turn.</td>
                        <td class="optionToggle">
                            <input type="checkbox">
                        </td>
                    </tr>
                </table>
            </div>
            </div>
            <!-- Work in progress notice -->
            <div id=wip>WIP</div>
        </main>
    </body>