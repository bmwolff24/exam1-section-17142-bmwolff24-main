// Please follow all the instructions below to add your code.
console.log('Benjamin Wolff, section 17142');

// Step 1: Please use console.log() to  
// print your FirstName LastName and your enrolled section number
// console.log('FirstName LastName, section xxxxx');


// Step 2: review the given data sets below. 
// You are not allowed to change these data sets.

// Data set 1: morning section (2D array: student names, scores)
let morningSection = [
    ["Alice", "Bob", "Charlie", "David", "Doris", "Frank", "Grace", "Heidi"],
    [95, 92, 85, 75, 65, 79, 80, 100]
];

// Data set 2: afternoon section (2D array: student names, scores)
let afternoonSection = [
    ["Ivan", "Judy", "Kevin", "Leo", "Mallory", "Nia", "Ann", "Peggy", "Quinn"],
    [98, 95, 91, 82, 78, 72, 68, 75, 72]
];

// Data set 3: students' year level data in JSON {student name: year level}
let studentYearsJSON = `{"Alice":"freshman", "Bob":"sophomore", 
    "Charlie":"junior", "David":"senior", "Doris":"freshman", 
    "Frank":"sophomore", "Grace":"junior", "Heidi":"senior", 
    "Ivan":"freshman", "Judy":"sophomore", "Kevin":"junior", 
    "Leo":"senior", "Mallory":"freshman", "Nia":"sophomore", 
    "Ann":"junior", "Peggy":"senior", "Quinn":"freshman"}`;


// Step 3: Calculate the average score for all students across both sections, then
// print the average score rounded to two decimal places.

// please add your code here for step 3
// ...
let total = 0;
let count = 0;


for (let i = 0; i < morningSection[1].length; i++) {
    total += morningSection[1][i];
    count++;
}


for (let i = 0; i < afternoonSection[1].length; i++) {
    total += afternoonSection[1][i];
    count++;
}

let average = total / count;
console.log("Average Score:", average.toFixed(2));

// Step 4: write a function to find the students with the highest score, then
// print the students name and their score.

// please add your code here for step 4
// ...
function findHighestStudent() {
    let highestScore = 0;
    let highestStudent = "";

   
    for (let i = 0; i < morningSection[1].length; i++) {
        if (morningSection[1][i] > highestScore) {
            highestScore = morningSection[1][i];
            highestStudent = morningSection[0][i];
        }
    }

   
    for (let i = 0; i < afternoonSection[1].length; i++) {
        if (afternoonSection[1][i] > highestScore) {
            highestScore = afternoonSection[1][i];
            highestStudent = afternoonSection[0][i];
        }
    }

    console.log("Highest Score:", highestStudent, highestScore);
}

findHighestStudent();

// Step 5: use a for loop to identify all students 
// who need academic support (score < 70) and then
// print their name, score and year level.

// please add your code here for step 5
// ...
let studentYears = JSON.parse(studentYearsJSON);


for (let i = 0; i < morningSection[1].length; i++) {
    if (morningSection[1][i] < 70) {
        let name = morningSection[0][i];
        let score = morningSection[1][i];
        console.log(name, score, studentYears[name]);
    }
}


for (let i = 0; i < afternoonSection[1].length; i++) {
    if (afternoonSection[1][i] < 70) {
        let name = afternoonSection[0][i];
        let score = afternoonSection[1][i];
        console.log(name, score, studentYears[name]);
    }
}

// Happy Spring Break!



