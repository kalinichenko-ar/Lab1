let n = prompt("¬ведите натуральное число n:");
n = Number(n);

let primes = [];
let num = 2;

while (primes.length < n) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            isPrime = false;
            break;
        }
    }
    if (isPrime) {
        primes.push(num);
    }
    num++;
}

alert(primes.join(" "));