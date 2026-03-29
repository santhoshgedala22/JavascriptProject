let str = "madam";

// write a logic to check if the given string is palidrome or not.

let rev = "";

for (let i = str.length - 1; i >= 0; i--) {
  rev = rev + str[i];
}
console.log(`Rev value is: ${rev}`);

if (str === rev) {
  console.log("It is a palindrome");
} else {
  console.log("It is not a palindrome");
}
