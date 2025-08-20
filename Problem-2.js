      // Generate odd number

function generateSeries(n) {
    let series = [];
    for (let i = 1; i <= n * 2; i += 2) {
        series.push(i);
    }
    return series;
}

// Run program
const readline = require("readline").createInterface({
    input: process.stdin,
    output: process.stdout
});

readline.question("Enter a number: ", (num) => {
    console.log(generateSeries(parseInt(num)));
    readline.close();
});
