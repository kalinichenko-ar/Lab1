let monthNumber = prompt("Введите номер месяца от 1 до 12:");
monthNumber = Number(monthNumber);

const months = ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];

if (monthNumber >= 1 && monthNumber <= 12 && !isNaN(monthNumber)) {
    alert(months[monthNumber - 1]);
} else {
    alert("Некорректный номер месяца");
}