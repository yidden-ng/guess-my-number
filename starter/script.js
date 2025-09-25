'use strict';
/*
console.log(document.querySelector('.message').textContent);

document.querySelector('.message').textContent = 'COrrect NumBEr';


document.querySelector('.number').textContent = 13;
document.querySelector('.score').textContent = 10;


document.querySelector('.guess').value = 33
console.log(document.querySelector('.guess').value);*/
let secnumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highscore = 0;

document.querySelector('.number').textContent = "?";

document.querySelector('.check').addEventListener('click', function(){
    let guess = Number(document.querySelector('.guess').value)
    console.log(typeof guess, guess)

    if (!guess){
      document.querySelector('.message').textContent = 'WHERE IS THE NUMBER'   
    } else if (guess === secnumber){
        document.querySelector('.message').textContent = 'Yay' ;
        document.querySelector('body').style.backgroundColor = '#60b347';
        document.querySelector('.number').style.width = '30rem';
        if (score > highscore){
            highscore = score;
            document.querySelector('.highscore').textContent = highscore;
        }
    } else if(guess !== secnumber){
        if (score > 1){
            document.querySelector('.message').textContent = guess > secnumber ? 'Too high' : 'Too Low'; score--
        } else {
            document.querySelector('.message').textContent = 'LOST'
        }
    }
//     } else if (guess > secnumber){
//         if (score > 1){
//         document.querySelector('.message').textContent = 'Your guess number is high!!!'; score--; 
//         document.querySelector('.score').textContent = score;
//         } else {
//             document.querySelector('.message').textContent = "LOL U LOST"
//             document.querySelector('.score').textContent = 0
//         }
//     } else if (guess < secnumber){ 
//         if (score > 1){
//         document.querySelector('.message').textContent = 'Too Low'; score--; 
//         document.querySelector('.score').textContent = score;
//     } else {
//         document.querySelector('.message').textContent = "LOL U LOST"
//         document.querySelector('.score').textContent = 0
//     }
// }
})


document.querySelector('.again').addEventListener('click', function(){
    score = 20;
    secnumber = Math.trunc(Math.random() * 20) + 1;
    
    document.querySelector('.message').textContent = 'Start Guessing';
    document.querySelector('.score').textContent = score;
    document.querySelector('body').style.backgroundColor = '#222';
    document.querySelector('.guess').value = '';
    document.querySelector('.number').textContent = secnumber;
    document.querySelector('.number').style.width = '15rem';
    //document.querySelector('.number').textContent = ''
})