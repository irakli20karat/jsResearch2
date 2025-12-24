// #1. Objects: References & Copying

/* CRITICAL CONCEPT: 
   Primitives (strings, numbers, bools) are assigned by VALUE.
   Objects (and arrays!) are assigned by REFERENCE.
*/

// --- 1.1 The Reference Problem ---
let user = { name: "Ika" };
let admin = user; // Copy the REFERENCE, not the object!

admin.name = "Bob"; // We change 'admin'...

console.log("--- 1.1 References ---");
console.log(user.name); // "Bob"! => 'user' sees the change because 'user' and 'admin' look at the SAME memory address.

// Comparison checks references, not values
let a = {};
let b = {}; 
console.log("{} == {}:", a == b); // false (different memory addresses)
console.log("admin == user:", admin == user); // true (same address)

// --- 1.2 Cloning Objects (Shallow Copy) ---

// Method A: Object.assign
let permissions1 = { canView: true };
let permissions2 = { canEdit: true };

// Copies properties from permissions1 and permissions2 into a NEW empty object
let combinedPermissions = Object.assign({}, permissions1, permissions2);

console.log("--- 1.2 Object.assign ---");
console.log(combinedPermissions); // { canView: true, canEdit: true }

// Method B: Spread Syntax (...) (Modern & Preferred for shallow copies)
// It "spreads" the properties of 'user' into a new object shell.
let cloneUser = { ...user }; 

cloneUser.name = "Not Bob"; // Changing clone...
console.log("Original User:", user.name); // "Bob" (Original stays safe!)
console.log("Clone User:", cloneUser.name); // "Not Bob"

// --- 1.3 Deep Cloning (The Nested Problem) ---
/* Shallow copies only copy the first level. 
   If an object has an object inside it, the inner object is still shared by reference!
*/
let heavyUser = {
    name: "John",
    sizes: {
        height: 182,
        width: 50
    }
};

let shallowClone = { ...heavyUser };
shallowClone.sizes.height = 200; // changing nested property

console.log("--- 1.3 Deep Clone Issues ---");
console.log("Original heavyUser height:", heavyUser.sizes.height); // 200! (OOPS, it changed)

// Solution: structuredClone (Modern JS)
// Creates a completely independent copy, even for nested objects.
let deepClone = structuredClone(heavyUser);
deepClone.sizes.height = 300;

console.log("Original after deep clone mod:", heavyUser.sizes.height); // 200 (Safe!)
console.log("Deep clone height:", deepClone.sizes.height); // 300


// #2. Numbers (Advanced)

// --- 2.1 Syntax & Definitions ---
let billion = 1e9;  // 1 and 9 zeros
let micro = 1e-6;   // 0.000001
let hex = 0xff;     // Hexadecimal (255)
let binary = 0b11111111; // Binary (255)

console.log("--- 2.1 Numbers ---");
console.log(billion); 

// --- 2.2 toString(base) ---
let num = 255;
console.log(num.toString(16));  // "ff" (hex)
console.log(num.toString(2));   // "11111111" (binary)
// Trick: call it directly on a number using two dots (first dot is decimal)
console.log(123452..toString(36)); // "2n9c" (base 36 is useful for shortening IDs)

// --- 2.3 Rounding Methods ---
let n = 3.1;
console.log("Floor:", Math.floor(n)); // 3 (down)
console.log("Ceil: ", Math.ceil(n));  // 4 (up)
console.log("Round:", Math.round(n)); // 3 (nearest)
console.log("Trunc:", Math.trunc(n)); // 3 (removes decimal part)

// toFixed returns a STRING!
let pi = 3.14159;
console.log("toFixed(2):", pi.toFixed(2)); // "3.14" (string)
console.log("toFixed to Number:", +pi.toFixed(2)); // 3.14 (number)

// --- 2.4 Imprecise Calculations (The 0.1 + 0.2 problem) ---
// Computers store numbers in binary, which cannot exactly represent 0.1
console.log("0.1 + 0.2 == 0.3 ?", 0.1 + 0.2 == 0.3); // false!
console.log("0.1 + 0.2 actual:", 0.1 + 0.2); // 0.30000000000000004

// Fix:
let sumFixed = (0.1 + 0.2).toFixed(2); // "0.30"
console.log("Fixed sum:", +sumFixed === 0.3); // true

// --- 2.5 Special Numeric Values ---
console.log(isNaN(NaN)); // true
console.log(isNaN("str")); // true (converts "str" to NaN then checks)

console.log(isFinite("15")); // true
console.log(isFinite("str")); // false
console.log(isFinite(Infinity)); // false

// --- 2.6 Parsing ---
// parseInt reads a number until it hits an error
console.log(parseInt("100px")); // 100
console.log(parseFloat("8.5em")); // 8.5
console.log(parseInt("a123")); // NaN (must start with a number)

// --- 2.7 Useful Math Functions ---
console.log(Math.random()); // Random between 0 and 1
console.log(Math.max(3, 5, -10, 0, 1)); // 5
console.log(Math.min(1, 2)); // 1
console.log(Math.pow(2, 10)); // 1024 (2 to power of 10)


// #3. Strings

// --- 3.1 Quotes ---
let single = 'Single';
let double = "Double";
let backticks = `Backticks`; // Superpower: allows embedding variables
console.log(`Hello, ${single}`); // "Hello, Single"

// --- 3.2 Special Characters ---
// \n = New line
// \t = Tab
// \' = Escaped quote
let guestList = "Guests:\n * John\n * Pete\n * Mary";
console.log("--- 3.2 Strings ---");
console.log(guestList);

// --- 3.3 Accessing Characters ---
let str = "Hello";
console.log(str[0]); // "H"
console.log(str.charAt(0)); // "H"
console.log(str[1000]); // undefined
console.log(str.length); // 5

// IMPORTANT: Strings are IMMUTABLE. You cannot change a character.
str[0] = 'h'; // Error (in strict mode) or does nothing
console.log(str); // Still "Hello"

// --- 3.4 Changing Case ---
console.log("Interface".toUpperCase()); // "INTERFACE"
console.log("Interface".toLowerCase()); // "interface"

// --- 3.5 Searching for Substrings ---
let phrase = "Widget with id";

console.log(phrase.indexOf("Widget")); // 0 (found at start)
console.log(phrase.indexOf("widget")); // -1 (case sensitive, not found)
console.log(phrase.indexOf("id")); // 1 (found inside 'Widget')
console.log(phrase.indexOf("id", 2)); // 12 (start searching from pos 2)

// Modern includes (returns boolean)
console.log(phrase.includes("Widget")); // true
console.log(phrase.startsWith("Wid")); // true
console.log(phrase.endsWith("id")); // true

// --- 3.6 Getting a Substring (slice) ---
// str.slice(start [, end]) -> returns part of string
// start: inclusive, end: exclusive
let text = "stringify";
console.log(text.slice(0, 5)); // "strin" (0, 1, 2, 3, 4)
console.log(text.slice(2));    // "ringify" (from 2 to end)
console.log(text.slice(-4, -1)); // "gif" (starts 4 from end, ends 1 from end)

// substring(start, end) is similar but swaps arguments if start > end.
// substr(start, length) is LEGACY. Avoid it.

// --- 3.7 Comparisons ---
// Strings are compared character by character (alphabetical/unicode order)
console.log("a" > "Z"); // true (lowercase codes are greater than uppercase codes)


// #4. Arrays (Basics)

/* Arrays are ordered collections of data.
   Technically, they are objects with special methods.
*/

// --- 4.1 Declaration ---
let fruits = ["Apple", "Orange", "Plum"];
let mix = ["Apple", { name: "John" }, true, function() { console.log('hi'); }];

console.log("--- 4.1 Arrays ---");
console.log(fruits[0]); // Apple
console.log(fruits.length); // 3
console.log(fruits[fruits.length - 1]); // Last element: "Plum"
console.log(fruits.at(-1)); // Modern way to get last element: "Plum"

// --- 4.2 Queue vs Stack ---
// Queue (FIFO - First In First Out): push/shift
// Stack (LIFO - Last In First Out): push/pop

// --- 4.3 Loops ---
// Old school
for (let i = 0; i < fruits.length; i++) {
    // console.log(fruits[i]);
}

// Modern (iterate over elements)
for (let fruit of fruits) {
    console.log("Fruit:", fruit);
}

// Avoid 'for..in' for arrays (it's slow and meant for generic objects)

// --- 4.4 Length Property Quirks ---
let arr = [1, 2, 3, 4, 5];
arr.length = 2; // TRUNCATES the array!
console.log(arr); // [1, 2]
arr.length = 5; 
console.log(arr[3]); // undefined (data is lost, doesn't come back)


// #5. Array Methods (Add/Remove/Modify)

let cart = ["Milk", "Bread"];

// --- 5.1 End of Array ---
cart.push("Eggs"); // Adds to end.
console.log("--- 5.1 Push ---", cart);
let lastItem = cart.pop(); // Removes from end.
console.log("Pop:", lastItem, "Remaining:", cart);

// --- 5.2 Start of Array ---
cart.unshift("Butter"); // Adds to start.
console.log("Unshift:", cart);
let firstItem = cart.shift(); // Removes from start.
console.log("Shift:", firstItem);

// --- 5.3 Splice ---
// arr.splice(start, deleteCount, elem1, ..., elemN)
// Can delete, insert, and replace. MODIFYING THE ORIGINAL ARRAY.
let tasks = ["I", "study", "JavaScript", "right", "now"];

// Remove 1 element at index 2
tasks.splice(2, 1); 
console.log("Splice Delete:", tasks); // ["I", "study", "right", "now"]

// Remove 2 elements at index 0 and INSERT "Listen"
tasks.splice(0, 2, "Listen");
console.log("Splice Insert:", tasks); // ["Listen", "right", "now"]

// --- 5.4 Slice (Copying) ---
// arr.slice([start], [end])
// Creates a NEW array. Does not modify original.
let copyTasks = tasks.slice(0, 2);
console.log("Slice Copy:", copyTasks); // ["Listen", "right"]

// --- 5.5 Concat ---
// Merges arrays
let moreTasks = tasks.concat(["later", "today"]);
console.log("Concat:", moreTasks);


// #6. Array Methods (Searching & Iterating)

// --- 6.1 forEach ---
// Just runs a function for every element. Returns nothing.
console.log("--- 6.1 forEach ---");
["Bilbo", "Gandalf", "Nazgul"].forEach((item, index, array) => {
    // console.log(`${item} is at index ${index} in ${array}`);
});

// --- 6.2 Searching Primitives ---
let nums = [1, 0, false];
console.log(nums.indexOf(0)); // 1
console.log(nums.indexOf(null)); // -1 (not found)
console.log(nums.includes(false)); // true

// --- 6.3 Searching Objects (find / findIndex) ---
// You cannot use indexOf for objects because of reference issues.
let users = [
    {id: 1, name: "John"},
    {id: 2, name: "Pete"},
    {id: 3, name: "Mary"}
];

// Find the user with id 2
let user2 = users.find(item => item.id == 2);
console.log("Find:", user2.name); // "Pete"

// If not found, returns undefined.
let user4 = users.find(item => item.id == 4); 
console.log("Find missing:", user4); // undefined

let userIndex = users.findIndex(item => item.name == "Mary");
console.log("FindIndex:", userIndex); // 2

// --- 6.4 FILTER ---
// Returns an ARRAY of all matching elements.
console.log("--- 6.4 Filter ---");
let someUsers = [
    {id: 1, name: "John", isActive: true},
    {id: 2, name: "Pete", isActive: false},
    {id: 3, name: "Mary", isActive: true}
];

// Get all active users
let activeUsers = someUsers.filter(user => user.isActive == true);
console.log("Active users:", activeUsers.length); // 2 
console.log(activeUsers[0].name, activeUsers[1].name);

// Filter simple numbers
let values = [1, 2, 10, 25, 4, 7];
let bigValues = values.filter(n => n > 5);
console.log("Big values:", bigValues); // [10, 25, 7]


// #7. Array Methods (Transforming)

// --- 7.1 MAP (The Most Used Method) ---
// Transforms an array into a new array of same length.
console.log("--- 7.1 Map ---");
let rawNames = ["bilbo", "gandalf", "nazgul"];
let lengths = rawNames.map(item => item.length);
console.log(lengths); // [5, 7, 6]

// Capitalize names
let prettyNames = rawNames.map(name => name[0].toUpperCase() + name.slice(1));
console.log(prettyNames); // ["Bilbo", "Gandalf", "Nazgul"]

// --- 7.2 Sort ---
// WARNING: Sorts strings by default!
let numbers = [1, 2, 15];
numbers.sort(); 
console.log("Bad Sort:", numbers); // [1, 15, 2] -> Because "15" comes before "2" in string dictionary

// Fix: Provide a compare function
// (a, b) => a - b for ascending
// (a, b) => b - a for descending
numbers.sort((a, b) => a - b);
console.log("Good Sort:", numbers); // [1, 2, 15]

// --- 7.3 Reverse ---
numbers.reverse();
console.log("Reverse:", numbers); // [15, 2, 1]

// --- 7.4 Split and Join ---
// String -> Array
let namesStr = "Bilbo, Gandalf, Saruman";
let namesArr = namesStr.split(', '); 
console.log("Split:", namesArr);

// Array -> String
let joinedStr = namesArr.join(';');
console.log("Join:", joinedStr); // "Bilbo;Gandalf;Saruman"

// --- 7.5 Reduce (The Accumulator) ---
// Used to calculate a single value based on the whole array.
// arr.reduce((accumulator, item) => ..., initialValue)

let costs = [100, 200, 50, 40];

// Summing up numbers
let totalCost = costs.reduce((sum, current) => sum + current, 0);
// Iteration 1: sum=0, current=100 -> returns 100
// Iteration 2: sum=100, current=200 -> returns 300
// Iteration 3: sum=300, current=50 -> returns 350 ...
console.log("Reduce Sum:", totalCost); // 390

// --- 7.6 Array.isArray ---
// typeof [] returns "object", so we need a special check.
console.log(typeof []); // "object"
console.log(Array.isArray([])); // true
console.log(Array.isArray({})); // false