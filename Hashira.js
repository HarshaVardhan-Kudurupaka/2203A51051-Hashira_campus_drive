const fs = require('fs');


function parseBigInt(value, base) {
    return BigInt(`0x${BigInt(parseInt(value, base)).toString(16)}`);
}

const data = JSON.parse(fs.readFileSync('testcase.json', 'utf8'));
const n = data.keys.n;

const points = [];
let count = 1;
for (let key in data) {
    if (key === 'keys') continue;

    const entry = data[key];
    const base = parseInt(entry.base);
    const value = entry.value;

    const yi = BigInt(parseInt(value, base));

    points.push({
        xi: BigInt(count),
        yi: yi
    });

    count++;
}

function computeConstantC(points) {
    let c = 0n;

    for (let i = 0; i < points.length; i++) {
        let numerator = 1n;
        let denominator = 1n;

        for (let j = 0; j < points.length; j++) {
            if (i === j) continue;

            numerator *= (0n - points[j].xi);          // (0 - xj)
            denominator *= (points[i].xi - points[j].xi);  // (xi - xj)
        }

        // Integer division, assuming denominator divides numerator * yi exactly
        c += (numerator * points[i].yi) / denominator;
    }

    return c;
}

const constantC = computeConstantC(points);
console.log(`Exact constant c (P(0)) is:\n${constantC.toString()}`);