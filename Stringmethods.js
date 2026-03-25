// Requirement:
// Input: " naveen kumar "
// Output: "NAVEEN_KUMAR"
// Conditions:
// Remove spaces
// Convert to uppercase
// Replace space with _

function formatUsername(name) {
    let trimmed = name.trim();
    let replaced = trimmed.replace(/\s+/g, "_");
    let formatted = replaced.toUpperCase();
    return formatted;
}
let str1 = " naveen kumar ";
let result = formatUsername(str1);
console.log(result);

// Requirement:
// Input: "test@gmail.com"
// Check:
// Must include "@"
// Must end with ".com"
// Output:
// "Valid Email" or "Invalid Email"

function validateEmail(email) {
    if (email.includes("@") && email.endsWith(".com")) {
        return "Valid Email";
    } else {
        return "Invalid Email";
    }
}
console.log(validateEmail("test@gmail.com"));

// Requirement:
// Input: "javascript is very powerful language"
// Output: 5
// Hint:
// Use split()

function countWords(str2) {
    let words = str2.split(" ");
    return words.length;
}
let str3 = "javascript is very powerful language";
let result1 = countWords(str3);
console.log(result1);

// Requirement:
// Input: "python python developer"
// Output: "python javascript developer"
// Condition:
// Only replace second "python"

function replaceSecondPython(str) {
    let count = 0;
    return str.replace(/python/g, (match) => {
        count++;
        if (count === 2) {
            return "javascript"; 
        }
        return match;
    });
}
let str4 = "python python developer";
let result2 = replaceSecondPython(str4);
console.log(result2);

// Requirement:
// Check password:
// Minimum 8 characters
// Must include:
// Uppercase
// Lowercase
// Number
// Output:
// "Strong" / "Weak"

function checkPassword(password) {
    if (password.length < 8) {
        return "Weak";
    }
    let hasUpper = /[A-Z]/.test(password);
    let hasLower = /[a-z]/.test(password);
    let hasNumber = /[0-9]/.test(password);

    if (hasUpper && hasLower && hasNumber) {
        return "Strong";
    } else {
        return "Weak";
    }
}
console.log(checkPassword("Test1234"));

// Requirement:
// Input: "hello"
// Output: "olleh"

function reverseString(str) {
    return str.split("").reverse().join("");
}
let str5 = "hello";
let result3 = reverseString(str5);
console.log(result3);

// Requirement:
// Input: DOB (year, month, date)
// Output: "You were born on Monday"
// Extra:
// Validate month (1–12)
// Validate date (1–31)

function getBirthDay(year, month, date) {
    if (month < 1 || month > 12) {
        return "Invalid month";
    }
    if (date < 1 || date > 31) {
        return "Invalid date";
    }
    let birthDate = new Date(year, month - 1, date);
    let days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let dayName = days[birthDate.getDay()];
    return `You were born on ${dayName}`;
}
console.log(getBirthDay(2000, 3, 25)); 

// Requirement:
// Display current time
// Update every second
// Hint:
// Use setInterval()  (Try how to use setInterval use AI)

function showTime() {
    let date3 = new Date()
    let time = date3.toLocaleTimeString()
    console.log(time);
}
setInterval(showTime, 1000);


// Requirement:
// Input: Two dates
// Output: Difference in days

function dateDifference(date1, date2) {
    let d1 = new Date(date1);
    let d2 = new Date(date2);
    let diffMs = Math.abs(d2 - d1);
    let diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    return diffDays;
}
console.log(dateDifference("2026-03-25", "2026-03-20"));

// Requirement:
// Input: "javascript"
// Output:
// { j:1, a:2, v:1, s:1, c:1, r:1, i:1, p:1, t:1 }

function countChars(str) {
    let result4 = {};
    for (let char of str) {
        if (result4[char]) {
            result4[char] += 1;
        } else {
            result4[char] = 1;
        }
    }
    return result4;
}
let input = "javascript";
let output = countChars(input);
console.log(output);