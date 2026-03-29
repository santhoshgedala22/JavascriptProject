// let num = 13;

// for (let i = 1; i < 11; i++) {
//   console.log(num * i);
// }

// let i = 1;
// while (i <= 10) {
//   console.log(num * i);
//   i++;
// }

// let j = 1;
// while (j <= 100) {
//   if (j % 2 == 0) {
//     console.log(j);
//   }
//   j++;
// }

// let j = 2;

// while (j <= 100) {
//   console.log(j);
//   j = j + 2;
// }

let num3 = 42043;

let sum = 0;
// let num3AsString = num3.toString();

// console.log(num3AsString, typeof num3AsString);
// let i = 0;
// while (i < num3AsString.length) {
//   sum = sum + Number(num3AsString[i]);
//   i++;
// }
// console.log(`Sum of digit is : ${sum}`);

// Another logic.

while (num3 > 0) {
  let rem = num3 % 10;
  sum = sum + rem;
  num3 = Math.floor(num3 / 10);
}

console.log(`Sum of digit is : ${sum}`);
