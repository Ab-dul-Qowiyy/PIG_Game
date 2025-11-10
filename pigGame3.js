

let scores, roundScore, activePlayer, gamePlaying;
gameInit();

document.querySelector('.btn-roll').addEventListener('click', function(){
   if(gamePlaying){
        let dice1 = Math.floor(Math.random()*6)+1;

        let diceDom = document.querySelector('.dice');
        diceDom.style.display = 'block';
        diceDom.src = 'dice-' + dice1+'.png'

        if(dice1 !== 1){
            roundScore+= dice1;
            document.querySelector('#current-' + activePlayer).textContent = roundScore
        }else {
        nextPlayer();
        }
    }
});


document.querySelector('.btn-hold').addEventListener('click', function(){
   if(gamePlaying){
        scores[activePlayer] += roundScore;

        document.querySelector('#score-'+ activePlayer).textContent =scores [activePlayer]

        let winningScore = 50;
        if(scores [activePlayer] >= winningScore) {
            document.querySelector('#name-'+ activePlayer).textContent= 'WINNER'
            document.querySelector('.dice').style.display ='none' 
            document.querySelector('.player-' + activePlayer + '-panel').classList.add('winner')
            document.querySelector('.player-' + activePlayer + '-panel').classList.remove('active')


            gamePlaying = false
            

        }else{

            nextPlayer();
        }
    }
})


function nextPlayer(){
    activePlayer === 0 ? (activePlayer = 1): (activePlayer=0)
    roundScore=0
    document.getElementById('current-0').textContent= roundScore;
    document.getElementById('current-1').textContent= roundScore;
    document.querySelector('.player-0-panel').classList.toggle('active');
    document.querySelector('.player-1-panel').classList.toggle('active')
    document.querySelector('.dice').style.display ='none' 


}


document.querySelector('.btn-new').addEventListener('click' , function(){
    gameInit();
})

function gameInit(){
    scores = [0,0]
    activePlayer=0;
    roundScore=0;
    document.querySelector('#dice-2').style.display ='none'
    document.getElementById('score-0').textContent='0'
    document.getElementById('score-1').textContent='0'
    document.getElementById('current-0').textContent='0'
    document.getElementById('current-1').textContent='0'
    gamePlaying=true;
}


