const Counter = {
    count: 0,
    add: function(value) {
        this.count += value;
    },
    sub: function(value) {
        this.count -= value;
    }
};

let action = prompt("¬ведите add или sub:");
let value = Number(prompt("¬ведите число:"));

if (action === "add") {
    Counter.add(value);
} else if (action === "sub") {
    Counter.sub(value);
}

alert(Counter.count);