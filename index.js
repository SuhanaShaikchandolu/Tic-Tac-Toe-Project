let boxes=document.querySelectorAll(".box");
let newGame= document.querySelector("#new-game");
let resetbut=document.querySelector("#reset-but");
let msg= document.querySelector("#msg");
let msgcontainer=document.querySelector(".msg-container");

let turn0=true;
const winPatterns=[
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame=()=>{
    turn0=true;
    enableboxes();
    msgcontainer.classList.add("hide");
}

boxes.forEach((box)=>{
    box.addEventListener("click", ()=>{
        if(turn0){
            box.innerText="O";
            turn0=false;
        }else{
            box.innerText="X";
            turn0=true;
        }
        box.disabled =true;
        checkWinner();
    });
});
const disabledboxes=()=>{
    for(let box of boxes){
    box.disabled=true;
    }
}

const enableboxes=()=>{
    for(let box of boxes){
    box.disabled=false;
    box.innerText="";
    }
}

const showwinner=(winner)=>{
    msg.innerText=`Congratulations, Winner is "${winner}"`;
    msgcontainer.classList.remove("hide");
    disabledboxes();
}
const checkWinner=()=>{
    for(let pattern of winPatterns){
        let pos1Val=boxes[pattern[0]].innerText;
        let pos2Val=boxes[pattern[1]].innerText;
        let pos3Val=boxes[pattern[2]].innerText;
        if(pos1Val != "" && pos2Val !="" && pos3Val !=""){
            if(pos1Val=== pos2Val && pos2Val=== pos3Val){
                showwinner(pos1Val);
            }
        }
        
    }
}

newGame.addEventListener("click", resetGame);
resetbut.addEventListener("click", resetGame);
