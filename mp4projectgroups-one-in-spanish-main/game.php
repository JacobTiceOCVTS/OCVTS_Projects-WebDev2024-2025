<!DOCTYPE html>
<html>
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>One in Spanish</title>
        <link rel="stylesheet" href="menu.css">
        <link rel="stylesheet" href="style.css">
        <link rel="preconnect" href="https://fonts.googleapis.com">
        <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
        <link href="https://fonts.googleapis.com/css2?family=Ubuntu:ital,wght@0,300;0,400;0,500;0,700;1,300;1,400;1,500;1,700&display=swap" rel="stylesheet">
        <script src="https://kit.fontawesome.com/80a927fb16.js" crossorigin="anonymous"></script>
    </head>
    <body>
        <nav>
            <a href="index.php"><h2>Menu</h2></a>
            <a href="options.php"><h2>Options</h2></a>
            <a href="tutorial.php"><h2>Tutorial</h2></a>
        </nav>
        <main>
            <div id="circle">
                <img id="circleText" src="circle text.png">
                <div><p>One in</p><p>Spanish</p></div>
            </div>
            <div id="gameBox">
                <div id="deck">
                    <div id="deckCards"></div>
                </div>
                <div id="play">
                    <div id="playCards"></div>
                </div>
                <div id="hand0" class="hands hand0">
                    <div id=hand0Cards class="cardBox"></div>
                </div>
                <div id="hand1" class="hands hand1">
                    <div id=hand1Cards class="cardBox"></div>
                </div>
                <div id="hand2" class="hands hand2">
                    <div id=hand2Cards class="cardBox"></div>
                </div>
                <div id="hand3" class="hands hand3">
                    <div id=hand3Cards class="cardBox"></div>
                </div>
            </div>
        </main>
        <script src="script.js"></script>
    </body>
</html>