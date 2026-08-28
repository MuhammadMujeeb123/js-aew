// 1. Student Result
function totalMarks(subject1, subject2, subject3) {
    return subject1 + subject2 + subject3;
}

// 2. Even or Odd
function checkEvenOdd(number) {
    return number % 2 === 0 ? "Even" : "Odd";
}

// 4. Temperature Converter
function celsiusToFahrenheit(celsius) {
    return (celsius * 9 / 5) + 32;
}


// Testing
console.log("Total Marks:", totalMarks(80, 75, 90));
console.log("7 is:", checkEvenOdd(7));
console.log("12 is:", checkEvenOdd(12));
console.log("25°C =", celsiusToFahrenheit(25) + "°F");