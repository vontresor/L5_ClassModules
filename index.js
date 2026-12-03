import ProgrammingAssignment from "./programming-assignment.js";

const assignments = [
    new ProgrammingAssignment("Лабораторная работа №5", 10, false, "JavaScript"),
    new ProgrammingAssignment("Практическое задание по классам", 20, true, "C#")
];

assignments.forEach((assignment, index) => {
    console.log(`Задание ${index + 1}:`);
    assignment.show();
});

const original = assignments[0];
const reference = original.copy();
const clone = ProgrammingAssignment.clone(original);

console.log("copy() возвращает ту же ссылку:", original === reference);
console.log("clone() создает новый объект:", original === clone);
