
// Лабораторная работа № 2

const grades = [
{ name: "Макар", score: 85 },
{ name: "Денис", score: 92 },
{ name: "Анна", score: 78 },
{ name: "Даша", score: 88 },
{ name: "Студент_X", score: 45 }
];

// Задание 1. Расчёт среднего балла
function calculateAverage(data) {
    let sum = 0;

    for (let i = 0; i < data.length; i++) {
        sum += data[i].score;
    }

    return data.length > 0 ? sum / data.length : 0;
}

// Задание 2. Поиск студента с наибольшей оценкой
function findTopStudent(data) {
    if (data.length === 0) {
        return null;
    }

    let topStudent = data[0];

    for (let i = 1; i < data.length; i++) {
        if (data[i].score > topStudent.score) {
            topStudent = data[i];
        }
    }

    return topStudent.name;
}

// Задание 3. Поиск студентов ниже проходного балла
function filterFailed(data, passScore) {
    let failed = [];

    for (let i = 0; i < data.length; i++) {
        if (data[i].score < passScore) {
            failed.push(data[i].name);
        }
    }

    return failed;
}

// Задание 4. Добавление буквенных оценок
function addLetterGrade(data) {
    for (let i = 0; i < data.length; i++) {
        if (data[i].score >= 90) {
            data[i].letter = "A";
        } else if (data[i].score >= 75) {
            data[i].letter = "B";
        } else {
            data[i].letter = "C";
        }
    }

    return data;
}

// Вывод результатов выполнения всех функций
console.log("Лабораторная работа №2");

console.log("\n1. Средний балл группы:");
console.log(calculateAverage(grades));

console.log("\n2. Лучший студент:");
console.log(findTopStudent(grades));

console.log("\n3. Список должников:");
console.log(filterFailed(grades, 60));

console.log("\n4. Итоговый массив с оценками:");
console.log(addLetterGrade(grades));
