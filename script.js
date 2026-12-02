const gameBoard= () =>{
   const board=[
    "","","",
    "","","",
    "","","",
];
const placeMark= (index,marker)=>{
    if(board[index] !== ""){
        return false;
    }
    board[index]= marker;
    return true;
};
const getboard= () => board;
const printboard=() => console.log(board);
return {getboard,
printboard,placeMark}
};

const game= gameBoard();
console.log(game.getboard())
const Player= (name,marker)=>{
    return {name,marker};
};

const gameboard= document.querySelector(".gameboard");
const sectionPlayer = document.querySelector(".players");

sectionPlayer.classList.add("sec")
const play1= document.querySelector(".one");
const play2= document.querySelector(".two");
const player1 = Player(play1.value, "X");
const player2 = Player(play2.value, "O");
const enter= document.querySelector(".enter");
enter.addEventListener("click",()=>{
    sectionPlayer.textContent= `Player 1 Name:${play1.value}  / Player 2 Name: ${play2.value}`;
})

const gameController= (game) =>{
    const playerOne= player1;
    const playerTwo= player2;
    let currentPlayer= playerOne;
    let gameOver= false;
    const switchPlayer = () => {
        currentPlayer = currentPlayer === playerOne ? playerTwo : playerOne;
    }
    const getCurrentPlayer = () => {
        return currentPlayer;
    } 
    const playRound = (index) =>{
        if (gameOver){
            return;
        }
        const marker= getCurrentPlayer().marker;
        const board= game.getboard();
        if (board[index]!==""){
            return false;
        }
        const winningCombination=[
            [0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[2,4,6],[0,4,8]
        ]
        const result =game.placeMark(index,marker);
        const draw = board.every(cell => cell !== "");
        const checkWinner = ()=>{
            return winningCombination.some(combination =>
    combination.every(index => board[index] === marker)
)
        }
        if (result === true){
            if(checkWinner()){
                console.log(`${marker} win`);
                gameOver=true;
            }else if(draw){
            console.log("It's a draw");
            gameOver= true;
        }else{
            switchPlayer()
        }}; 
    }
    return {
        switchPlayer,getCurrentPlayer,playRound,
    }
}
const controller= gameController(game);

const displayController= (()=> {
    const render = () => {
        gameboard.innerHTML="";
            const board = game.getboard();
            board.forEach((cell,index)=>{
            const cellElement= document.createElement("div");
            cellElement.classList.add("cell")
            cellElement.textContent= cell;
            cellElement.addEventListener("click",()=>{
                controller.playRound(index);
                displayController.render();
            })
            gameboard.appendChild(cellElement)
            })
    };
    return {render};
})();
displayController.render()
