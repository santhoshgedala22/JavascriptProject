let str = "Hello World";
let count = 0;

// for (let i = 0; i < str.length; i++) {
//   if (str[i] === "a" || str[i] === "e" || str[i] === "o" || str[i] === "u") {
//     count++;
//   }
// }

console.log(count);

// With Switch case:
for (let i = 0; i < str.length; i++) {
  let char = str.charAt(i).toLowerCase();
  switch (char) {
    case "a":
    case "e":
    case "i":
    case "o":
    case "u":
      console.log(char);
      count++;
      break;
  }
}

console.log(count);
