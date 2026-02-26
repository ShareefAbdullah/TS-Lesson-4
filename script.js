//Typescript - Lesson 4
//Task 1
var sayHello = function (name) { return "Hello, ".concat(name, "!"); };
console.log(sayHello("John"));
//Task 2
var addNumbers = function (num1, num2) { return num1 + num2; };
console.log(addNumbers(5, 3));
var character = {
    firstName: "James",
    lastName: "Ford",
    age: 44
};
var getFullName = function (person) { return "".concat(person.firstName, " ").concat(person.lastName); };
console.log(getFullName(character));
var firstPoint = {
    x: 4,
    y: 3
};
var secondPoint = {
    x: 6,
    y: 7
};
var getDistance = function (point1, point2) {
    var deltaX = point2.x - point1.x;
    var deltaY = point2.y - point1.y;
    return +Math.sqrt(Math.pow(deltaX, 2) + Math.pow(deltaY, 2)).toFixed(2);
};
console.log(getDistance(firstPoint, secondPoint));
//Task 5
var filterByType = function (array, type) { return array.filter(function (el) { return typeof el === type; }); };
console.log(filterByType([1, 3, 5, "a", "b", "c", true, false], "boolean"));
