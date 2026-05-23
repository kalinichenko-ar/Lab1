let input1 = prompt("¬ведите список натуральных чисел через зап€тую:");
let arr1 = input1.split(",").map(Number);
arr1.sort(function(a, b) {
    return a - b;
});
alert(arr1.join(", "));
