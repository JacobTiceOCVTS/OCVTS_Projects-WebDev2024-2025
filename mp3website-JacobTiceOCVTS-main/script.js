// Variables
const files = ["A", "B", "C", "D", "E", "F", "G", "H"];
const squares = [];
const pieces = [];
let currentPlayer = 'w';
let selectedPiece = '';
let rankDist = '';
let valid;
let piece;
let checkmate;
let stalemate;
let pendingPromotion = false;

// Create game board function, initializes the board in starting position
function initialize() {
    let color = 'darkbg';
    // Creates the board
    for (let i=8; i>0; i--){
    
        // alternates color on each file
        if (color == 'darkbg'){
            color = 'lightbg';
        } else {
            color = 'darkbg';
        }

        files.forEach(file => {
            const div = document.createElement('div');
            const name = file + i.toString();
            div.id = name;
            div.classList.add('squares', color);
            document.getElementById('board').appendChild(div);
            const squareObj = {
                name:name,
                file:file,
                rank:i,
                piece:'',
                color:color.substring(0, color.length - 2)
            };
            div.onclick = function(){selectPiece(squareObj)}
            const pieceObj = {
                name:'',
                team:'',
                square:'',
                class:'',
                hasMoved:false
            }
            //switch to set beginning pieces
            switch(squareObj.rank){
                case 7:
                    squareObj.piece = pieceObj;
                    pieceObj.team = 'b';
                    pieceObj.name = 'P';
                    pieceObj.square = squareObj;
                    div.innerHTML = 'P';
                    pieceObj.class = 'dark';
                    break;
                case 2:
                    squareObj.piece = pieceObj;
                    pieceObj.team = 'w';
                    pieceObj.name = 'P';
                    pieceObj.square = squareObj;
                    div.innerHTML = 'P';
                    pieceObj.class = 'light';
                    break;
                case 8:
                    if (squareObj.file == 'A' || squareObj.file == 'H'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'b';
                        pieceObj.name = 'R';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'R';
                        pieceObj.class = 'dark';
                    }
                    if (squareObj.file == 'B' || squareObj.file == 'G'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'b';
                        pieceObj.name = 'N';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'N';
                        pieceObj.class = 'dark';
                    }
                    if (squareObj.file == 'C' || squareObj.file == 'F'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'b';
                        pieceObj.name = 'B';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'B';
                        pieceObj.class = 'dark';
                    }
                    if (squareObj.file == 'D'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'b';
                        pieceObj.name = 'Q';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'Q';
                        pieceObj.class = 'dark';
                    }
                    if (squareObj.file == 'E'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'b';
                        pieceObj.name = 'K';
                        pieceObj.check = false;
                        pieceObj.square = squareObj;
                        div.innerHTML = 'K';
                        pieceObj.class = 'dark';
                    }
                    break;
                case 1:
                    if (squareObj.file == 'A' || squareObj.file == 'H'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'w';
                        pieceObj.name = 'R';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'R';
                        pieceObj.class = 'light';
                    }
                    if (squareObj.file == 'B' || squareObj.file == 'G'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'w';
                        pieceObj.name = 'N';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'N';
                        pieceObj.class = 'light';
                    }
                    if (squareObj.file == 'C' || squareObj.file == 'F'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'w';
                        pieceObj.name = 'B';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'B';
                        pieceObj.class = 'light';
                    }
                    if (squareObj.file == 'D'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'w';
                        pieceObj.name = 'Q';
                        pieceObj.square = squareObj;
                        div.innerHTML = 'Q';
                        pieceObj.class = 'light';
                    }
                    if (squareObj.file == 'E'){
                        squareObj.piece = pieceObj;
                        pieceObj.team = 'w';
                        pieceObj.name = 'K';
                        pieceObj.check = false;
                        pieceObj.square = squareObj;
                        div.innerHTML = 'K';
                        pieceObj.class = 'light';
                    }
                    break;
            }
            squares.push(squareObj);
            if (pieceObj.name) {
                pieces.push(pieceObj);  
            }
            if (color == 'lightbg'){
                color = 'darkbg';
            } else {
                color = 'lightbg';
            }
        })
    }

    {
    const prompt = document.createElement('div');
    prompt.id = 'promotion';
    document.getElementById('body').appendChild(prompt);
    let color = 'darkbg';
    for (let i = 0; i < 4; i++) {
        color = (color == 'darkbg') ? 'lightbg' : 'darkbg';
        const promotion = document.createElement('div');
        promotion.id = `promotion${(i+1)}`;
        promotion.classList.add('squares');
        promotion.classList.add(color);
        promotion.innerHTML = ['Q', 'R', 'B', 'N'][i];
        promotion.onclick = function() {
            piece.name = ['Q', 'R', 'B', 'N'][i];
            pendingPromotion = false;
            document.getElementById('body').removeChild(prompt);
            display();
        }
        prompt.appendChild(promotion);
    }
    }

    const player = document.createElement('div');
    player.id = 'currentPlayer';
    player.innerHTML = 'Current Player: ';
    document.getElementById('infoBox').appendChild(player);
    document.getElementById('infoBox').appendChild(document.getElementById('resign'));
    display();
}

function toggleArticles(article) {
    const articleElement = document.getElementById(article)
    if (articleElement.classList.contains('visible')){
        articleElement.classList.remove('visible')
    } else {
        articleElement.classList.add('visible')
    }
}

function display() {
    squares.forEach(square => {
        pieces.forEach(piece => {
            if (piece == square.piece){

                const img = document.createElement('img');
                img.src = `images/${piece.team}_${piece.name}.png`; // Assuming images are named like "w_P.png", "b_R.png", etc.
                img.alt = `${square.name} ${piece.name} ${piece.team}`
                document.getElementById(square.name).innerHTML = '';
                document.getElementById(square.name).appendChild(img)
                
                if (piece.class == 'light'){
                    document.getElementById(square.name).classList.remove('dark');
                    document.getElementById(square.name).classList.add('light');
                } else if (piece.class == 'dark') {
                    document.getElementById(square.name).classList.remove('light');
                    document.getElementById(square.name).classList.add('dark'); 
                }
            } else if (square.piece == '') {
                document.getElementById(square.name).innerHTML = '';
            }
            if (piece.name == 'K' && piece.check == true) {
                document.getElementById(piece.square.name).classList.add('check');
            }
        })
        if (square.name == selectedPiece.name && square.piece != '') {
            document.getElementById(square.name).classList.add('selected');
        } else if (document.getElementById(square.name).classList.contains('selected')){
            document.getElementById(square.name).classList.remove('selected');
        }
           document.getElementById(square.name).classList.remove('check');
    })

    document.getElementById('currentPlayer').innerHTML = `Current Player: ${currentPlayer == 'w' ? 'White' : 'Black'}`
    document.getElementById('currentPlayer').style.color = currentPlayer == 'w' ? 'var(--alttext)' : 'var(--text)';
}

function selectPiece(location) {
    if (checkmate || stalemate) {return}
    let selPiece = location.piece;
    if (selectedPiece == '' && location.piece != '' && selPiece.team == currentPlayer){
        selectedPiece = location;
    } else if (selectedPiece != '' && location.piece != '' && selPiece.team == currentPlayer) {
        selectedPiece = location;
    } else if (selectedPiece == location){
        selectedPiece = '';
    } else if (selectedPiece != location) {
        playerMove(selectedPiece, location);
    }
    display();
}

function isBlocked(selPieceLocation, moveLocation) {
    const startFileIndex = files.indexOf(selPieceLocation.file);
    const targetFileIndex = files.indexOf(moveLocation.file);
    const fileDiff = targetFileIndex - startFileIndex;
    const rankDiff = moveLocation.rank - selPieceLocation.rank;

    let fileStep = 0, rankStep = 0;
    if (fileDiff !== 0) fileStep = fileDiff > 0 ? 1 : -1;
    if (rankDiff !== 0) rankStep = rankDiff > 0 ? 1 : -1;

    const steps = Math.max(Math.abs(fileDiff), Math.abs(rankDiff));

    for (let i = 1; i < steps; i++) {
        const currentFile = files[startFileIndex + (fileStep * i)];
        const currentRank = selPieceLocation.rank + (rankStep * i);
        const square = squares.find(sq => sq.file === currentFile && sq.rank === currentRank);
        if (square && square.piece !== '') {
            valid = false;
            return;
        }
    }
}

function validateMove(piece, selPieceLocation, moveLocation, capturing) {
    valid = false;
    const startFileIndex = files.indexOf(selPieceLocation.file);
    const targetFileIndex = files.indexOf(moveLocation.file);
    if (piece.team == 'w') {
        rankDist = '+';
    } else if (piece.team == 'b') {
        rankDist = '-';
    }
    if (selPieceLocation == moveLocation) {
        return;
    }
    switch(piece.name){
        case 'P':
            {
                let distance = rankDist + '1'
                if (capturing) {
                    if (moveLocation.rank == (selPieceLocation.rank + parseInt(distance)) && (Math.abs(startFileIndex-targetFileIndex) == 1)){
                        valid = true;
                    }
                } else if (piece.hasMoved && !capturing) {
                    if (moveLocation.rank == (selPieceLocation.rank + parseInt(distance)) && moveLocation.file == selPieceLocation.file){
                        valid = true;
                    }
                } else if (!piece.hasMoved && !capturing) {
                    if (moveLocation.rank == (selPieceLocation.rank + parseInt(distance)) && moveLocation.file == selPieceLocation.file){
                        valid = true;
                    }
                    distance = rankDist + '2'
                    if (moveLocation.rank == (selPieceLocation.rank + parseInt(distance)) && moveLocation.file == selPieceLocation.file){
                        valid = true;
                    }
                }
            }
            break;
        case 'B':
            {
                if (Math.abs(startFileIndex-targetFileIndex)==Math.abs(selPieceLocation.rank-moveLocation.rank)) {
                    valid=true;
                }
                isBlocked(selPieceLocation, moveLocation);
            }
            break;
        case 'R':
            {
                if (selPieceLocation.rank == moveLocation.rank || selPieceLocation.file == moveLocation.file) {
                    valid = true;
                }
                isBlocked(selPieceLocation, moveLocation);
            }
            break;
        case 'Q':
            {
                // Queen moves like a Rook or a Bishop
                // Check if the move is valid for either piece
                if (selPieceLocation.rank == moveLocation.rank || selPieceLocation.file == moveLocation.file || Math.abs(startFileIndex-targetFileIndex)==Math.abs(selPieceLocation.rank-moveLocation.rank)) {
                    valid = true;
                }
                isBlocked(selPieceLocation, moveLocation);
            }
            break;
        case 'K':
            {
                // King moves one square in any direction
                // Check if the move is one square away in any direction
                if (Math.abs(startFileIndex-targetFileIndex) <= 1 && Math.abs(selPieceLocation.rank-moveLocation.rank) <= 1) {
                    valid = true;
                }
            }
            break;
        case 'N':
            {
                // Knight moves in an L shape: 2 squares in one direction and 1 square perpendicular
                // or 1 square in one direction and 2 squares perpendicular
                if ((Math.abs(startFileIndex-targetFileIndex) == 2 && Math.abs(selPieceLocation.rank-moveLocation.rank) == 1) || (Math.abs(startFileIndex-targetFileIndex) == 1 && Math.abs(selPieceLocation.rank-moveLocation.rank) == 2)) {
                    valid = true;
                }
            }
            break;
    }
}

function isCheck() {
    pieces.forEach(p => {if (p.name === 'K') {p.check = false}});
    pieces.forEach(attacker => {
        if (attacker.team === currentPlayer) {
            return;
        }
        const attackerSquare = squares.find(square => square.piece == attacker);
        if (!attackerSquare){
            return;
        }
        pieces.forEach(king => {
            if (king.name != 'K' || king.team == attacker.team) {
                return;
            }
            validateMove(attacker, attackerSquare, king.square, true);
            if (valid) {
                // alert(attacker.name + ' ' + attackerSquare.name);
                king.check = true
            }
        })
    })
}

function isCheckmate() {
    const king = pieces.find(p => p.name === 'K' && p.team === currentPlayer);
    if (!king || !king.check) return false;
    
    checkmate = true;
    let canMove = false;
    let canBlock = false;
    let canCapture = false;
    squares.forEach(square => {
        if (king && king.square && square) {
            validateMove(king, king.square, square, false);
            if (square.piece) return;
            if (valid) {

                const kingOriginalSquare = king.square;
                const originalTargetPiece = square.piece;

                kingOriginalSquare.piece = '';
                king.square = square;
                square.piece = king;

                isCheck();

                if (!king.check) {
                    canMove = true;
                }

                king.square = kingOriginalSquare;
                kingOriginalSquare.piece = king;
                square.piece = originalTargetPiece;
                if (originalTargetPiece) {
                    originalTargetPiece.square = square
                }
            }
        }
    })

    const defenders = pieces.filter(p => p.team === currentPlayer && p.name !== 'K');
    defenders.forEach(defender => {
        squares.forEach(square => {
            validateMove(defender, defender.square, square, square.piece);
            if (valid) {
                
                const defenderOriginalSquare = defender.square;
                const originalTargetPiece = square.piece;

                defenderOriginalSquare.piece = '';
                defender.square = square;
                square.piece = defender;

                isCheck();

                if (!king.check) {
                    canBlock = true
                }

                defender.square = defenderOriginalSquare;
                defenderOriginalSquare.piece = defender;
                square.piece = originalTargetPiece;
                if (originalTargetPiece) {
                    originalTargetPiece.square = square
                }
            }
        })
    })

    const attackers = pieces.filter(p => {
        validateMove(p, p.square, king.square, true);
        if (valid && p.team != currentPlayer) {
            return true
        }
    })
    attackers.forEach(attacker => {
        defenders.forEach(defender => {
            validateMove(defender, defender.square, attacker.square, true);
            if (valid) {
                canCapture = true
            }
        })
    })

    if (canMove || canBlock || canCapture) {
        checkmate = false;
    }
}

function isStalemate() {
    const king = pieces.find(p => p.name === 'K' && p.team === currentPlayer);
    if (!king || king.check) return false;

    stalemate = true;
    intermediateStalemateValue = 

    pieces.forEach(piece => {
        if (piece.team === currentPlayer) {
            squares.forEach(square => {
                validateMove(piece, piece.square, square, square.piece);
                if (valid) {
                    const pieceOriginalSquare = piece.square;
                    const originalTargetPiece = square.piece;
    
                    pieceOriginalSquare.piece = '';
                    defender.square = square;
                    square.piece = piece;
    
                    isCheck();
    
                    if (!king.check) {
                        canBlock = true
                    }
    
                    piece.square = pieceOriginalSquare;
                    pieceOriginalSquare.piece = defender;
                    square.piece = originalTargetPiece;
                    if (originalTargetPiece) {
                        originalTargetPiece.square = square
                    }
                }
            })
        }
    })
}

function playerMove(selPieceLocation, moveLocation) {
    
    if (!selPieceLocation || !moveLocation) {
        return;
    } else if (!selPieceLocation.piece) {
        return;
    }
    squares.forEach(square =>{
        if(square == selPieceLocation){
            piece = square.piece;
        }
    })
    if (selPieceLocation.piece != '') {
        if (piece.team == currentPlayer) {
            let capturing = false;
            if (moveLocation.piece){
                capturing = true
            }
            if (moveLocation) {
                validateMove(piece, selPieceLocation, moveLocation, capturing);
                if (valid) {
                    // from here until line 391 was assisted by AI
                    const king = pieces.find(p => p.name === 'K' && p.team === currentPlayer);
                    if (king?.check) {
                        // Store original positions
                        const originalPieceSquare = piece.square;
                        const originalMoveLocationPiece = moveLocation.piece;

                        // Temporarily update state
                        moveLocation.piece = piece;
                        piece.square = moveLocation;
                        selPieceLocation.piece = '';
                
                        // Check if this move resolves the check
                        isCheck();
                        
                        // Restore state immediately
                        selPieceLocation.piece = piece;
                        piece.square = originalPieceSquare;
                        moveLocation.piece = originalMoveLocationPiece;
                
                        if (king.check) { // Check persisted after simulation
                            alert("Must resolve check!");
                            return;
                        }
                        valid = true
                    }
                    
                    // Store original state
                    const originalTargetPiece = moveLocation.piece;

                    moveLocation.piece = piece;
                    piece.square = moveLocation;
                    selPieceLocation.piece = '';
                    if (originalTargetPiece) {
                        originalTargetPiece.square = '';
                    }

                    // Validate final position
                    isCheck();
                    const currentKing = pieces.find(p => p.name === 'K' && p.team === currentPlayer);

                    if (currentKing?.check) {
                        // Revert move completely
                        selPieceLocation.piece = piece;
                        piece.square = selPieceLocation;
                        moveLocation.piece = originalTargetPiece;
                        if (originalTargetPiece) {
                            originalTargetPiece.square = moveLocation;
                            pieces.push(originalTargetPiece);
                        }
                        alert("Cannot move into check!");
                        return;
                    }

                    pendingPromotion = (pieces.find(p => p.name == 'P' && (p.square.rank == 8 || p.square.rank == 1))) ? true : false;

                    // alert("pendingPromotion: " + pendingPromotion)

                    while (pendingPromotion) {
                        // const promotion = prompt("Promote to (Q, R, B, N):");
                        // if (promotion == 'Q' || promotion == 'R' || promotion == 'B' || promotion == 'N'){
                        //     piece.name = promotion;
                        //     pendingPromotion = false;
                        // } else {
                        //     alert("Invalid promotion");
                        // }
                        
                    } 

                    piece.hasMoved = true;
                    
                    selectedPiece = '';
                    if (currentPlayer == 'w') {
                        currentPlayer = 'b';
                    } else {
                        currentPlayer ='w';
                    }

                    isCheck();
                    isCheckmate();
                    if (checkmate) {
                        return;
                    }
                    display();
                }
            }
        }
    }
}



document.getElementById('resign').addEventListener('click', function(){
    checkmate = true
    document.getElementById('infoBox').innerHTML = `${currentPlayer == 'w' ? 'Black' : 'White'} wins!`
    display();
});

initialize();