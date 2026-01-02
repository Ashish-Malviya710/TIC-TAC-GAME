let btn = document.querySelectorAll(".box");
let resBtn = document.querySelector(".reset");
let newBtn = document.querySelector(".Newset");
let Winnermsg = document.querySelector(".msg ");
let msg = document.querySelector("#win");
let turn0 = true;

const winPatt = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

btn.forEach((box) => {
  box.addEventListener("click", () => {
    if (turn0) {
      box.innerText = "X";
    } else {
      box.innerText = "O";
    }
    turn0 = !turn0;
    box.disabled = true;
    checkWinn();
  });
});

const resetGame = () => {
  turn0 =true;
  Enable()
    Winnermsg.classList.add("hide");
}
const Diswinner = () =>{
  for(let box of btn ){
    box.disabled = false;
   
  }
}
const Enable = () =>{
  for(let box of btn ){
     box.disabled = false;
     box.innerText ="";
  }
}

const showWinner =(winner) =>{
  Winnermsg.innerText = ` Congratulation Winner is ${winner}`;
  Winnermsg.classList.remove("hide");
  Diswinner()
}

const checkWinn = () => {
  for (let pattern of winPatt) {
      let pos1val =btn[pattern[0]].innerText;
      let pos2val = btn[pattern[1]].innerText;
       let pos3val= btn[pattern[2]].innerText;
       if(pos1val != "" && pos2val != "" && pos3val != ""){
        if(pos1val==pos2val && pos2val == pos3val){
            console.log("winner", pos1val);
            showWinner(pos1val);
        }
       }
  }
};

resBtn.addEventListener("click", resetGame);
newBtn.addEventListener("click", resetGame);