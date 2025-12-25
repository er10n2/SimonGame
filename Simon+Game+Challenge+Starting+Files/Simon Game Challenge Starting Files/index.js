const textTitle =$('#level-title');
let level =0;

let gameHasStarted = false;

let randomSequence = [];

let buttonPressedSequence = [];

let randomSequenceGenerate = false; //used to see if the random sequence has been completed
let gameOver = false;


let playAudio = new Audio;

$(document).keydown(function() {

    if(gameOver){
        // Reset everything
        gameOver = false;
        gameHasStarted = false;
        level = 0;
        randomSequence = [];
        buttonPressedSequence = [];

        startGame(); // now start a fresh game
        return;
    }

    startGame();
});



const buttons = ["green", "red", "yellow", "blue"];

  //is used to select a random button from the buttons array

function startGame(){

    textTitle.css('color', '#FEF2BF')
   
    console.log("game started ", gameHasStarted);

if(!gameHasStarted){

     level++;
    textTitle.text('Game Started - level:'+level);

    gameHasStarted = true;
   


      console.log("game started  inner:", gameHasStarted);

    randomSequence = [];
    buttonPressedSequence= [];

    const randomNumber = Math.floor(Math.random()*buttons.length);

    console.log("random number : ",randomNumber);
    console.log("randommmmmmmm",randomNumber);

for(let i =0; i<=randomNumber; i++){

    const btnChoosen = buttons[Math.floor(Math.random()*buttons.length)]; //HERE !!!!!!!!!!!!

     randomSequence.push(btnChoosen);

     console.log('random sequence :' ,randomSequence);

     const btnId = btnChoosen;
    
     setTimeout(function () {
$('#' + btnId).addClass('pressed');
}, i * 500);

setTimeout(function () {
$('#' + btnId).removeClass('pressed');
}, i * 500 + 350);




}
 randomSequenceGenerate = true;
  console.log('random sequence total :' ,randomSequence);


  
}else{
    alert("game has already started!");
}



}



$('.btn').click(function(){

     
    if(gameHasStarted ===false){

        console.log('start the game first');
        return;

    } 
    if(randomSequenceGenerate ===false){

        console.log("please wait until sequence finishes");
        return;

    }else{

    let btnClicked = this;
    btnClicked.classList.add('pressed');

    setTimeout(function(){

        btnClicked.classList.remove('pressed');
    },100)


    let btnId = $(btnClicked).attr('id');

if(btnId === 'blue'){
    playAudio = new Audio('sounds/blue.mp3');
    playAudio.play();

}else if(btnId === 'green'){
 playAudio = new Audio('sounds/green.mp3');
    playAudio.play();


}else if(btnId === 'red'){
 playAudio = new Audio('sounds/red.mp3');
    playAudio.play();


}else if(btnId === 'yellow'){
 playAudio = new Audio('sounds/yellow.mp3');
    playAudio.play();


}

    buttonPressedSequence.push(btnId);

    console.log("buttn pressed sequence:",buttonPressedSequence);

    if(buttonPressedSequence.length === randomSequence.length){
        doArraysMatch(randomSequence, buttonPressedSequence);
    }

}
     

      
})


function doArraysMatch(randomSequencee, randomButtonClickedSequence){


    if(randomSequencee.length !== randomButtonClickedSequence.length){
             return false;
    }


    for(let i =0; i< randomSequencee.length;i++){

        if(randomSequencee[i] !== randomButtonClickedSequence[i]){
            console.log("sequence failed");
            gameOver = true;
            level = 0;
            gameHasStarted= false;
            textTitle.css('color','red');
               textTitle.text("Game Over! Press any key to restart.");

               playAudio = new Audio('sounds/wrong.mp3');
               playAudio.play();
            return false;

        }


    }

    console.log("sequence was correct, congrats, go with next level");
    gameHasStarted = false;

    setTimeout(function(){
 startGame();
    },1000)
   
    return true;

}