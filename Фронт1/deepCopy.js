function deepCopy(obj) {
    if (obj === null || typeof obj !== "object") {
        return obj;
    }
    let copy = {};
    for (let key in obj) {
      	copy[key] = deepCopy(obj[key]);
    }
    return copy;
}

let original = {
    name: "Андрей",
    age: 21,
    address: {
        city: "Краснодар",
        street: "Пушкина-Колотушкина",
        apartment: {
            number: 52,
            floor: 67
        }
    },
    work: {
        company: "ООО Моя оборона",
        position: "Солнечный зайчик стеклянного глаза"
    }
};

alert("Исходный объект:\n" + JSON.stringify(original, null, 2));

let copy = deepCopy(original);

copy.name = "Петр";
copy.address.city = "Санкт-Петербург";
copy.address.apartment.number = 42;
copy.work.position = "Траурный мячик нелепого мира";

alert("Оригинал после изменения копии:\n" + JSON.stringify(original, null, 2));
alert("Копия:\n" + JSON.stringify(copy, null, 2));