const main = document.querySelector('main');
const startGameForm = document.querySelector('.start-game-form');
const form = document.querySelectorAll('form');

const tile = document.querySelectorAll('.tile');
const dialogTile = document.querySelectorAll('.dialog-tile');
const markOne = document.querySelector('.mark-o');
const markTwo = document.querySelector('.mark-t');
const scoreOne = document.querySelector('.score-o');
const scoreTwo = document.querySelector('.score-t');
const endGameModal = document.querySelector('.display-winner');
const gameResult = document.querySelector('.game-result');
const scoreOneDisplay = document.querySelector('.p-one-score');
const scoreTwoDisplay = document.querySelector('.p-two-score');
const playAgain = document.querySelector('.play-again');
const playerOneDisplay = document.querySelector('.one');
const playerTwoDisplay = document.querySelector('.two');
const startGame = document.querySelector('.start-game');
const restartGame = document.querySelector('.restart');
const nameOne = document.querySelector('#name-one');
const nameTwo = document.querySelector('#name-two');
const playerOneSmallHeader = document.querySelector('.p-one-name');
const playerTwoSmallHeader = document.querySelector('.p-two-name');

const nameBoxOne = document.querySelector('.name-box-one');
const nameBoxTwo = document.querySelector('.name-box-two');
const playerOneHeader = document.querySelector('.player-one');
const playerTwoHeader = document.querySelector('.player-two');

const nameInputFormOne = document.querySelector('.name-input-form-one');
const nameInputFormTwo = document.querySelector('.name-input-form-two');
const nameInputOne = document.querySelector('.input-name-one');
const nameInputTwo = document.querySelector('.input-name-two');
const closeIconOne = document.querySelector('.close-one');
const closeIconTwo = document.querySelector('.close-two');
const checkIconOne = document.querySelector('.check-one');
const checkIconTwo = document.querySelector('.check-two');


//Prevent Default Form Behaviour
form.forEach((unit) => unit.addEventListener('submit', (e) => e.preventDefault()));

//Trigger Game Start
startGameForm.addEventListener('submit', () => {
    Game.startTheGame(0);
})

//Restart Game Clicked
restartGame.addEventListener('click', ()=>{
    Game.startTheGame();
})

//Detect Tile Input
tile.forEach((button, i) => {
    button.addEventListener('click', (e) => {
        Gameboard.addMark(e.target, i);
    });
})

//Player
const Player = (myMark, score, id) => {
    let name;

    function setName(newName){
        name = newName;
    }

    function getName(){
        return name;
    }

    function inputName(){
        if(!id) {
            nameBoxOne.classList.add('hidden');
            nameInputFormOne.classList.remove('hidden');
            nameInputOne.value = playerOneHeader.textContent;
        } else {
            nameBoxTwo.classList.add('hidden');
            nameInputFormTwo.classList.remove('hidden');
            nameInputTwo.value = playerTwoHeader.textContent;
        }
    }

    function setNewName(){
        if(!id){
            name = nameInputOne.value;
            playerOneHeader.textContent = name;
            nameInputFormOne.classList.add('hidden');
            nameBoxOne.classList.remove('hidden');
        } else {
            name = nameInputTwo.value;
            playerTwoHeader.textContent = name;
            nameInputFormTwo.classList.add('hidden');
            nameBoxTwo.classList.remove('hidden');
        }
    };

    function closeNameInput(){
        if(!id){
            nameInputFormOne.classList.add('hidden');
            nameBoxOne.classList.remove('hidden');
        } else {
            nameInputFormTwo.classList.add('hidden');
            nameBoxTwo.classList.remove('hidden');
        }
    }
    function changeMyMark() {
        if(myMark === 'X') {
            myMark = 'O';
        } else {
            myMark = 'X';
        }
    }

    function upMyScore() {score++};
    function getScore() {return score};
    function getMark() {return myMark};
    function selectMyself() {!id ? playerOneDisplay.classList.add('selected') : playerTwoDisplay.classList.add('selected')};
    function deselectMyself() {!id ? playerOneDisplay.classList.remove('selected') : playerTwoDisplay.classList.remove('selected')};
    return {getScore, getMark, changeMyMark, upMyScore, selectMyself, deselectMyself, inputName, setNewName, closeNameInput, setName, getName};
}
    //Declare two player objects
    const playerOne = Player('X', 0, 0);
    const playerTwo = Player('O', 0, 1);
//Game
const Game = (()=>{
    let currentPlayer = playerOne;
    let startingPlayer = playerOne;
    
    function startTheGame(set=1) {
        if(!set){
            playerOne.setName(nameOne.value ? nameOne.value : 'Player 1');
            playerTwo.setName(nameTwo.value ? nameTwo.value : 'Player 2');
        }
        playerOneHeader.textContent = playerOne.getName();
        playerTwoHeader.textContent = playerTwo.getName();
        currentPlayer.deselectMyself();
        currentPlayer = startingPlayer;
        currentPlayer.selectMyself();
        startGame.classList.add('hidden');
        startGameForm.classList.add('hidden');
        main.classList.remove('hidden');
        restartGame.classList.remove('hidden');
        Gameboard.setGameboard();
        
        //Log Marks
        console.log(playerOne.getMark());
        console.log(markTwo.innerHTML);
    }

    function playAgain() {
        startingPlayer = switchPlayer(startingPlayer);
        playerOne.changeMyMark();
        playerTwo.changeMyMark();
        markOne.innerHTML = playerOne.getMark();
        markTwo.innerHTML = playerTwo.getMark();
        scoreOne.innerHTML = playerOne.getScore();
        scoreTwo.innerHTML = playerTwo.getScore();
        startTheGame();
    }

    //Switch Player
    function switchPlayer(thisPlayer = currentPlayer) {
        thisPlayer.deselectMyself();
        if (thisPlayer === playerOne) {
            thisPlayer = playerTwo;
        } else {
            thisPlayer = playerOne;
        }
        thisPlayer.selectMyself();
        currentPlayer = thisPlayer;
        return thisPlayer;
    }

    function endGame(mark, isTie){
        let endGameResult;

        if (!isTie){
            if (playerOne.getMark() === mark){
                endGameResult = `It's a win for ${playerOne.getName()}!`;
                playerOne.upMyScore();
            } else {
                endGameResult = `It's a win for ${playerTwo.getName()}!`;
                playerTwo.upMyScore();
            }
        } else {
            endGameResult = "It's a tie!";
        }
        
        tile.forEach((button) => {
            button.setAttribute('disabled', 'true');
        })
        gameResult.innerHTML = endGameResult;
        playerOneSmallHeader.textContent = playerOne.getName();
        playerTwoSmallHeader.textContent = playerTwo.getName();
        scoreOneDisplay.textContent = playerOne.getScore();
        scoreTwoDisplay.textContent = playerTwo.getScore();
        endGameModal.showModal();
        Gameboard.renderGameboard(dialogTile);
    }

    return {startTheGame, switchPlayer, endGame, playAgain};
})();
// endGameModal.showModal();


//Gameboard
const Gameboard = (() => {
    let gameboardArr = [...Array(9).keys()];
    let mark = 'X';
   
    markCount = 0;

    function setGameboard(){
        markCount = 0;
        mark = 'X';
        gameboardArr = [...Array(9).keys()];
        tile.forEach((button)=>{
            button.disabled = false;
        })
        renderGameboard(tile);
    }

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
        tileClicked.setAttribute('disabled', 'true');
        gameboardArr[i] = mark;
        markCount++;
        if (gameLogic()) {
            console.log('Win!');
            Game.endGame(mark, 0);
            return;
        } else if (markCount === 9) {
            console.log('Finish');
            Game.endGame(mark, 1);
            return;
        }
        Game.switchPlayer();
        changeMark();
        renderGameboard(tile);
    }
    
    function renderGameboard(tileType){
        tileType.forEach((button, i)=>{
            if(gameboardArr[i] === 'X') { 
                button.innerHTML = `<img alt="x-icon" src="assets/x_icon.png" width="70" height="70">`;
            } else if(gameboardArr[i] === 'O'){
                button.innerHTML = `<img alt="o-icon" src="assets/o_icon.png" width="70" height="70"">`;
            } else {
                button.innerHTML = "";
            }
        })
    }

    function changeMark(){
        if (mark === 'X') {
            mark = 'O';
        } else {
            mark = 'X';
        }
    }

    return {addMark, setGameboard, renderGameboard};
})();

//Play Again Button Clicked
playAgain.addEventListener('click', () => {
    endGameModal.close();
    Game.playAgain();
})
// Game.startTheGame(0); //Testing 


//Attach listeners
nameBoxOne.addEventListener('click', ()=>{playerOne.inputName()});
nameBoxTwo.addEventListener('click', ()=>{playerTwo.inputName()});

checkIconOne.addEventListener('click', ()=>{playerOne.setNewName()});
checkIconTwo.addEventListener('click', ()=>{playerTwo.setNewName()});

closeIconOne.addEventListener('click', ()=>{playerOne.closeNameInput()});
closeIconTwo.addEventListener('click', ()=>{playerTwo.closeNameInput()});