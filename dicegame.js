const diceTotal = 2;

function rollOneDie() {
    return Math.floor(Math.random() * 6) + 1;
}

//play 1 game
function playGame() {
    let score = 0;
    let dice = [];

    for (let i = 0; i < diceTotal; i++) {
        dice.push(rollOneDie());
    }

    // play until no dice are left
    while (dice.length > 0) {
        // If there are not any 3’s, the lowest die is taken off the board and the 
        // value of that lowest die is awarded for this roll.
        if (dice.includes(3)) {

            dice = dice.filter(d => d !== 3);
        } else {
            // find the lowest die
            let lowest = Math.min(...dice);
            score += lowest;

            // remove lowest dice
            let index = dice.indexOf(lowest);
            dice.splice(index, 1);
        }

        // roll again with however many dice are left
        let newDice = [];
        for (let i = 0; i < dice.length; i++) {
            newDice.push(rollOneDie());
        }
        dice = newDice;
    }

    return score;
}

// Run many games
function simulate() {
    let numOfGames = 10000;
    let results = {};

    let startTime = Date.now();
    for (let i = 0; i < numOfGames; i++) {
        let total = playGame();

        if (results[total] === undefined) {
            results[total] = 1;
        } else {
            results[total]++;
        }
    }


    console.log("Number of simulations was " + numOfGames + " using " + diceTotal + " dice.");
    let totals = Object.keys(results).map(Number).sort((a, b) => a - b);

    for (let t of totals) {
        let count = results[t];
        let proportion = count / numOfGames;
        console.log("Total " + t + " occurs " + proportion.toFixed(2) + " occurred " + count + " times.");
    }


    let endTime = Date.now();
    console.log(startTime);
    console.log(endTime);
    let elapsedSeconds = (endTime - startTime) / 1000
    console.log("Total simulation took " + elapsedSeconds.toFixed(2) + " seconds.");

}

simulate();
