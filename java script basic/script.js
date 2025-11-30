// let a = 10;
// let b = 20;
// let sum = a + b;
// console.log("The sum is: " + sum);

// function addNumber(a, b) {
//   let sum = console.log(a);
//   let aum = console.log(b);
// }

// addNumber(10, 345);

// const addNumber = function (a, b) {
//   let result = a + b;
//   return result;
// };
//
// let ans = addNumber(20, 44);
// console.log(ans);
// alert(ans);
//

//! Anonymus function

// (function () {
//   console.log("hitman");
// })();

//! coding challenge : simple calculator program
//solution

// function add(a,b){
//     let results = a + b;
//     return results;

// }

// console.log(add(10,2))

// const add = (a, b) => {
//   let results = a + b;
//   return results;
// };
// let ans = add(23, 23);
// console.log(ans);

//! character counter tool ==

// Bulid a small application where users can input text , and the tool displays the length of the textm converts
// converts it oto uppercase and lowercase  and slices or replaces parts of the text.

//solution

function characterCount(text) {
  let length = text.length;
  return length;
}

const results = characterCount(" iam the healing right now ");

const txtToLowerCase = (text) => {
  let lowercase = text.toLowerCase();
  return lowercase;
};

console.log(txtToLowerCase("HITMAN"));

const txtToUpperCase = (text) => {
  let uppercase = text.toUpperCase();
  return uppercase;
};

console.log(txtToUpperCase("laksjdfl"));

const slicedTxt = function (txt, start, end) {
  let sliced = txt.slice(start, end);
  return sliced;
};

console.log(slicedTxt("HITMAN", 0, 3));

//!   coding challenge :string Formatter

//Design a tool that takes user input for a string and applies various transformation , like converting
// it ot lowercase or uppercase , counting characters , finding a word's index, and concatenating it with another string .

//!  coding challenge :BMI CalCulator
// Develop a function-bases project where users input their height and weight , and the app calculator their  BMI using a  function that returns the result .Add consitional statements to  display health status bases on the BMI Value.

const calculateBMI = (weight, height) => {
  let bmi = (weight / height) * height;

  console.log(bmi);
};
calculateBMI(85, 182);

//!  coding challege : Student grading system

// -  Descriptions : create a simples application that accepts student marks calculates if the student has passed,'"
// fail, or performed exceptionally bases on the defined critieria.
// - Features;
// - input for total possible marks and marks obtained.
// - calculate if the student has passes ( >=  50%).
//  - calculate if the student has performed exceptions (< 80%).
// - compare the student's marks against the class average.
//  - display results in a user-friendly format

//solution

function StudentGradingSystem(totalMarks, obtainedMark, classAverage) {
  let passingCriteria = totalMarks * 0.5;
  let exceptionalCriteria = totalMarks * 0.8;
}


function asd(height,weight){
  let bmi = (weight / height) * height;
  console.log(bmi);

}
calculateBMI(199,45);