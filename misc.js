// Part 1 Exercises (use Copilot inline suggestions)

// Exercise 1: Comment-Driven Development
// Function to calculate the factorial of a number  
function factorial(n) {
    if (n === 0) {
        return 1;
    }
    return n * factorial(n - 1);
}

// Exercise 2: Array Operations
const numList = [1, 2, 3, 4, 5];

// Filter even numbers from the array
const evenNumbers = numList.filter(num => num % 2 === 0);

// Map the numbers array to their squares
const squaredNumbers = numList.map(num => num * num);


// Exercise 3: Function from Signature
// Type this on a new line and press Enter:
function reverseString(str) {
    return str.split('').reverse().join('');
} 


// Exercise 4: Process User Data
function processUserData(users) {
    let result = [];
    for (let i = 0; i < users.length; i++) {
        if (users[i].age >= 18) {
            result.push({
                name: users[i].name,
                email: users[i].email,
            });
        }
    }
    return result;
}