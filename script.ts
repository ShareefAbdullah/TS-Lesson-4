//Typescript - Lesson 4
//Task 1
const sayHello = (name: string) => `Hello, ${name}!`;

console.log(sayHello("John"));

//Task 2
const addNumbers = (num1: number, num2: number) => num1 + num2;

console.log(addNumbers(5, 3));

//Task 3
type Person = {
    firstName: string,
    lastName: string,
    age: number
}

const character: Person = {
    firstName: "James",
    lastName: "Ford",
    age: 44
} 

const getFullName = (person: Person) => `${person.firstName} ${person.lastName}`;

console.log(getFullName(character));

//Task 4
type Point = {
    x: number,
    y: number
}

const firstPoint: Point = {
    x: 4,
    y: 3 
}

const secondPoint: Point = {
    x: 6,
    y: 7
}

const getDistance = (point1: Point, point2: Point) => {
    const deltaX = point2.x - point1.x;
    const deltaY = point2.y - point1.y;
    return +Math.sqrt(deltaX**2 + deltaY**2).toFixed(2);
}

console.log(getDistance(firstPoint, secondPoint));

//Task 5
const filterByType = (array: Array<any>, type: string) => array.filter(el => typeof el === type);

console.log(filterByType([1, 3, 5, "a", "b", "c", true, false], "boolean"));

