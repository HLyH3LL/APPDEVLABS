
const appName = "Plant Care App";
let counter = 0;

const greet = (name) => {
    counter++;

    return `Welcome to ${appName}, ${name}! Visit number: ${counter}`;
};

console.log(greet("Student"));
console.log(greet("Plant Lover"));