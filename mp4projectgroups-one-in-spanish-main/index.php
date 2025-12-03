<!-- /* DO NOT DELETE THIS COMMENT
    To run php in codespaces
    Open terminal
    Type: php -S localhost:8000https://reimagined-space-rotary-phone-694qvxg65767frgvq-8000.app.github.dev/
    Hit enter
    If it does not open in browser, go to new tab and type URL http://localhost:8000/index.php
*/ -->

<!DOCTYPE html>
<html lang="en">
    <head>
        <meta charset="UTF-8">
        <meta name="description" content="Marking Period 4 project">
        <meta name="author" content="Jacob Tice and Zachary Spaloss">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>One in Spanish</title>
        
        <link href="menu.css" rel="stylesheet">
        
    </head>
 <body>
    <header>
        <h1>One in Spanish</h1>
    </header>
    <main>
        <div id="grid">
            <div id="buttonBox">
                <a href="game.php"><button>Play</button></a>
                <a href="options.php"><button>Options</button></a>
                <a href="tutorial.php"><button>Tutorial</button></a>
                <button onclick="toggleChangelog()" id="changelogButton">Changelog</button>
            </div>
            <div id="changelogContainer">
                <p>Hover a change to see more...</p>
                <div id="changelog">
                    <ul>
                        <h3 id="v0.7">v0.7</h3>
                        <h4>IT'S THE LAST DAY. HELP.</h4>
                        <li class="gameChange Z">Fixed centering of hands and play area</li>
                        <li class="siteChange J">Finished tutorial page</li>
                        <li class="siteChange Z">Added nav to game page</li>

                        <hr>

                        <h3 id="v0.6">v0.6</h3>
                        <h4>Ignore the cheat function, it doesn't do anything I swear</h4>
                        <li class="gameChange J">Added reversing</li>
                        <li class="gameChange J">Improved turn order</li>
                        <li class="gameChange J">Added cheating</li>
                        <li class="gameChange J">Added +2 and +4 cards</li>

                        <hr>

                        <h3 id="v0.5">v0.5</h3>
                        <h4>In rememberance of fish, the blue +10</h4>
                        <li class="fish">Added fish</li>

                        <hr>

                        <h3 id="v0.4">v0.4</h3>
                        <h4>I wanna go play minecraft...</h4>
                        <li class="gameChange J">Added turn order</li>
                        <li class="gameChange J">Added skip cards</li>
                        <li class="gameChange J">Added wild cards</li>
                        <li class="gameChange J">Reworked deck and play area</li>
                        <li class="gameChange Z">Added card icons</li>
                        <li class="gameChange J">Moved all display stuff into display function</li>
                        <li class="siteChange J">Added Options page</li>
                        <li class="siteChange J">Added framework for Tutorial page</li>

                        <hr>

                        <h3 id="v0.3">v0.3</h3>
                        <h4>The Circle™... it's so... <i>mesmerizing...</i></h4>
                        <li class="gameChange Z">Added ability to play cards</li>
                        <li class="siteChange Z">Added The Circle™</li>
                        <li class="siteChange Z J">Messed with styling</li>

                        <hr>

                        <h3 id="v0.2">v0.2</h3>
                        <h4>"The game is practically playable!"</h4>
                        <li class="siteChange Z">Finished home page</li>
                        <li class="gameChange J">Added ability to draw cards</li>
                        <li class="gameChange J">Added card colors</li>
                        <li class="gameChange J">Added card numbers</li>
                        <li class="gameChange J">Added card rendering</li>

                        <hr>

                        <h3 id="v0.1">v0.1</h3>
                        <h4>Fun Fact: <i>Uno</i> is <b>One in Spanish</b></h4>
                        <li class="siteChange Z">Added changelog</li>
                        <li class="gameChange J">Added page formatting for game</li>
                        <li class="gameChange J">Added deck and hands</li>
                    </ul>
                </div>
            </div>
        </div>
        <div id="tooltip">
            <p id="changeType"></p>
            <p id="changeAuthor"></p>
        </div>
    </main>
   <script src="menu.js"></script>
</body>
</html>