let year = 2025;

function isLeapYear(year) {
  if (year % 4 === 0) {
    return true;
  } else {
    return false;
  }
}

let isLeap = isLeapYear(year);
console.log(`${year} is a leap year? ${isLeap}`);
