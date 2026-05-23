let str = prompt("Введите строку для проверки на палиндром:");
let cleaned = str.replace(/\s/g, "").toLowerCase();
let reversed = cleaned.split("").reverse().join("");

if (cleaned === reversed) {
    alert("Да");
} else {
    alert("Нет");
}