let num = 2;

//print multiplication table of num using for loop.

for (let i = 1; i <= 10; i++) {
  console.log(num * i);
}
console.log(`End of loop`);

// For Each loop
let arrNames = ["Santu", "Siva", "Arun", "Cherry"];

for (let name of arrNames) {
  console.log(name);
}

console.log(`For Each loop option 2`);
arrNames.forEach((name) => console.log(name));
