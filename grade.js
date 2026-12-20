// grade.js - grade for a score from 0 to 100
const score =85;
let grade;

if (score >= 91 && score <=100) {
    grade = "A";
} else if (score >= 81) {
    grade = "B";
} else if (score >=71) {
    grade = "C";
} else if (score >= 61) {
    grade = "D"
} else if (score >= 51) {
    grade = "E";
} else {
    grade = "F";
}

const status = score >= 51 ? "passed" : "not passed";
console.log(status);

switch (grade) {
case "A":
console.log("Great");
break;
case "B":
console.log("Very Good");
break;
case "C":
console.log("Good");
break;
case "D":
console.log("Not bad");
break;
case "E":
console.log("Satisfactory");
break;
case "F":
console.log("Failed");
break;
default:
console.log("other");
break;
}
console.log(grade);
