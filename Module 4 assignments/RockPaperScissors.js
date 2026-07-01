PlayerChoice =prompt("Do you choose rock, paper, or scissors?") 
 playerChoice = PlayerChoice.toLowerCase();

let playerNum;

 if (playerChoice == "rock") {
    playerNum = 33;
} else if (playerChoice == "paper") {
    playerNum = 66;
} else {
    playerNum =99;
}
console.log(playerNum)
 
let rand = (Math.random() * 100);
while ((rand % 33) > 5) {
     rand = (Math.random() * 100)
    }
    computerChoice = Math.floor(rand)
  console.log(computerChoice)
  
  
  
  
if (playerNum > computerChoice){
    console.log("you win")
} else if (playerNum < computerChoice){ 
    console.log("you lose")
} else { console.log ("tie")}