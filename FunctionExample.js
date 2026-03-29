function helloWorld() {
  console.log("Hello, World!");
}

function greet(name) {
  console.log(`Hello, ${name}!`);
}

function add(a, b) {
  console.log(a + b);
}

export function checkEvenOdd(num) {
  if (num % 2 === 0) {
    return "Even";
  } else {
    return "Odd";
  }
}

helloWorld(); // Output: Hello, World!
greet("Alice"); // Output: Hello, Alice!
add(5, 3); // Output: 8

let result = checkEvenOdd(10);
console.log(result);
