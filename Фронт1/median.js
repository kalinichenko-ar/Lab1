function median() {
    let numbers = [];
    for (let i = 0; i < arguments.length; i++) {
        numbers.push(arguments[i]);
    }
    numbers.sort(function(a, b) {
        return a - b;
    });
    let len = numbers.length;
    if (len % 2 === 0) {
        return (numbers[len / 2 - 1] + numbers[len / 2]) / 2;
    } else {
        return numbers[Math.floor(len / 2)];
    }
}
    let a = Number(prompt("Число 1:"));
    let b = Number(prompt("Число 2:"));
    let c = Number(prompt("Число 3:"));
    let d = Number(prompt("Число 4:"));
    let e = Number(prompt("Число 5:"));
    let result = median(a, b, c, d, e);
    alert(result);
    let input3 = prompt("Введите числа через запятую:");
    let arr3 = input3.split(",").map(Number);
    result = median.apply(null, arr3);
    alert(result);
