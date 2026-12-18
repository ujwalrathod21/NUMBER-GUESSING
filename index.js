let randomNum=Math.floor(Math.random()*100)+1;
let attempts=0;

function checkGuess(){
    let guess=Number(document.getElementById("guess").value);
    let message=document.getElementById("message");

    if(document.getElementById("guess").value===""||guess<1||guess>100){
        message.innerText="enter a number between 1 and 100";
        return;
    }
    attempts++;
    if(guess===randomNum){
        message.innerText="🎉congratulations! correct guess!";

    }
    else if(guess<randomNum){
        message.innerText="TOO LOW! TRY AGAIN!";
    }
    else{
        message.innerText="TOO HIGH! TRY AGAIN!";
    }

    document.getElementById("attempts").innerText="Attempts:"+ attempts;
}
function restartGame() {

    randomNumber = Math.floor(Math.random() * 100) + 1;

    attempts = 0;

    document.getElementById("guess").value = "";

    document.getElementById("message").innerText = "Start guessing!";

    document.getElementById("attempts").innerText = "Attempts: 0";
}