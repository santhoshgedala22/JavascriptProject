//arrow function with no parameters.

let printHello = () => {
  console.log("Hello, world!");
};

//arrow function with parameters.

let greet = (name) => {
  console.log(`Hello, ${name}`);
};

//arrow function with return value.

let square = (num) => {
  return num * num;
};

printHello();
greet("Santu");
console.log(square(10));
