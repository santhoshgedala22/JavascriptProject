let num1 = 30;
let num2 = 45;

/*Swapping numbers without using a third varibale.*/

console.log(`Before Swapping numbers: num1: ${num1}, num2: ${num2}`);

num1 = num1 + num2; // 75
num2 = num1 - num2; // 75-45 = 30
num1 = num1 - num2; // 75-30 = 45

console.log(`After Swapping numbers: num1: ${num1}, num2: ${num2}`);
