let str = prompt("Введите строку из скобок (например (())()()):");
let stack = [];
let correct = true;

for (let i = 0; i < str.length; i++) {
    if (str[i] === "(") {
        stack.push("(");
    } else if (str[i] === ")") {
        if (stack.length === 0) {
            correct = false;
            break;
        } else {
            stack.pop();
        }
    } else {
        correct = false;
        break;
    }
}

if (correct && stack.length === 0) {
    alert("Правильная");
} else {
    alert("Неправильная");
}