function generateSeries(a) {
    let series = [];
    let limit = (a % 2 === 0) ? a - 1 : a; // if even, take previous odd number

    for (let i = 1; i <= limit * 2; i += 2) {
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
    let a = parseInt(num);
    console.log(generateSeries(a));
    readline.close();
});
