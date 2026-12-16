
const numbers = [1, 2, 3];

const result = numbers.map((num) => {
    console.log("Current num:", num);
    return num * 2;
});

console.log("Original array:", numbers);
console.log("New array:", result);
