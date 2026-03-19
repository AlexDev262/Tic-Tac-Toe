const tile = document.querySelectorAll('.tile');
const markOne = document.querySelectorAll('.mark-o');
const markTwo = document.querySelectorAll('.mark-t');
const endGameModal = document.querySelector('.display-winner');
const gameResult = document.querySelector('.game-result');
const scoreOneDisplay = document.querySelector('.p-one-score');
const scoreTwoDisplay = document.querySelector('.p-two-score');
const playAgain = document.querySelector('.play-again');


//Detect Tile Input
tile.forEach((button, i) => {
    button.addEventListener('click', (e) => {
        Gameboard.addMark(e.target, i);
    });
})

//Player
const Player = (myMark, score) => {
    function changeMyMark() {
        if(myMark === 'X') {
            myMark = 'O';
        } else {
            myMark = 'X';
        }
    }

    function upMyScore() {
        score++;
    }

    function getScore() {return score};
    function getMark() {return myMark};

    return {getScore, getMark, changeMyMark, upMyScore};
}

//Game
const Game = (()=>{
    const playerOne = Player('X', 0);
    const playerTwo = Player('O', 0);
    let gameNumber = 1;
    let winner;

    function startGame() {
        gameNumber++;
        playerOne.changeMyMark();
        playerTwo.changeMyMark();
        markOne.innerHTML = playerOne.getScore();
        markTwo.innerHTML = playerTwo.getScore();
    }

    function endGame(mark, isTie){
        let endGameResult;

        if (!isTie){
            if (playerOne.getMark === mark){
                endGameResult = 'win for Player 2';
                winner = 'Player 2';
                playerTwo.upMyScore();
            } else {
                endGameResult = 'win for Player 1';
                winner = 'Player 1';
                playerOne.upMyScore();
            }
        } else {
            endGameResult = 'tie';
        }
        
        tile.forEach((button) => {
            button.setAttribute('disabled', 'true');
        })
        gameResult.innerHTML = endGameResult;
        scoreOneDisplay.innerHTML = playerOne.getScore();
        scoreTwoDisplay.innerHTML = playerTwo.getScore();
        endGameModal.showModal();
    }

    return {startGame, endGame};
})();

//Gameboard
const Gameboard = (() => {
    const gameboardArr = [...Array(9).keys()];
    let mark = 'X';
    markCount = 0;

    function gameLogic(){
        let isWin = 0;
        for (let i=0; i<9; i+=3) {
            if (gameboardArr[i]===gameboardArr[i+1] && gameboardArr[i+1]===gameboardArr[i+2]) 
            {
                isWin = 1;
            }
        }
        for (let i=0; i<3; i++) {
            if (gameboardArr[i]===gameboardArr[i+3] && gameboardArr[i+3]===gameboardArr[i+6]) 
            {
                isWin = 1;
            }
        }
        if (gameboardArr[0]===gameboardArr[4] && gameboardArr[4]===gameboardArr[8]) 
        {
            isWin = 1;
        }
        if (gameboardArr[2]===gameboardArr[4] && gameboardArr[4]===gameboardArr[6]) 
        {
            isWin = 1;
        }
        return isWin;
        }
    

    function addMark(tileClicked, i){
        console.log('run addMark');
        tileClicked.innerHTML = mark;
        tileClicked.setAttribute('disabled', 'true');
        gameboardArr[i] = mark;
        changeMark();
        markCount++;
        if (gameLogic()) {
            console.log('Win!');
            game.endGame(mark, 0);
        } else if (markCount === 9) {
            console.log('Finish');
            game.endGame(mark, 1);
        }
    }

    function changeMark(){
        if (mark === 'X') {
            mark = 'O';
        } else {
            mark = 'X';
        }
    }

    return {addMark};
})();

//Play Again Button Clicked
playAgain.addEventListener('click', () => {
    endGameModal.close();
    game.startGame();
})


console.log(Gameboard);