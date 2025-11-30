let randomNumber = Math.ceil(Math.random() * 20); // Generates a random number between 1 and 20
console.log(randomNumber);

let input = document.querySelector('input');
let message = document.querySelector('#message');
let btns = document.querySelector('#btns');
let box = document.querySelector('.box');
let score = document.querySelector('.score');
let highscore = document.querySelector('.highscore');

btns.addEventListener('click', function() {
    if (randomNumber === Number(input.value)) {
        message.textContent = "You Won!";
        box.textContent = randomNumber;
        input.value = "";
        score = highscore.textContent ; 
         // Update highscore if current score is higher
    } else {
        score.textContent = Number(score.textContent) - 1; // Correctly update the score
        console.log(randomNumber - Number(input.value));

        if (Number(input.value) > randomNumber) {
            message.textContent = "Too High!";
        } else {
            message.textContent = "Too Low!";
        }

        // Check if the guess is close to the random number
        let difference = Math.abs(randomNumber - Number(input.value));

        if (difference <= 2) {
            message.textContent = "You're close! But try again.";
        } 
    } 

});
