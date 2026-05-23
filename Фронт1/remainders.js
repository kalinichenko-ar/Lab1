let input2 = prompt("¬ведите список натуральных чисел через зап€тую:");
let arr2 = input2.split(",").map(Number);
let remainders = [];
for (let i = 0; i < arr2.length; i++) {
    remainders.push(arr2[i] % 5);
}
alert(remainders.join(", "));