let str1 = "Clean World Green World";

let rev = "";

console.log(str1[str1.length - 1]);

//Option 1  using for loop.

for (let i = str1.length - 1; i >= 0; i--) {
  rev += str1[i];
}
console.log(str1);

console.log(rev);

// Option 2 using while loop
console.log(`-----------------Using While Loop------------------`);
let j = str1.length - 1;
let rev1 = "";
while (j >= 0) {
  rev1 += str1[j];
  j--;
}
console.log(rev);

// Option 3 using inbuilt function.

console.log(`---------------------Using inbuilt functions------------------`);
rev = "";
rev = str1.split("").reverse().join("");

console.log(rev);
