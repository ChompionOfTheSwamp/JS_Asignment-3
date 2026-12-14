
                
// 3. Declare and initialize a strings array.
// 4. Declare and initialize a numbers array.
// 5. Declare and initialize a boolean array.
// 6. Declare and initialize a mixed array.

/* var stringsArray = ["apple", "banana", "cherry"];
var numbersArray = [1, 2, 3, 4, 5];
var booleanArray = [false, 7 < 5, 5 === 5];
var mixedArray = ["hello", 42, null, 9.9 > 8.8, "world"]; */

// Q---Declare and Initialize an array and store available
// education qualifications in Pakistan (e.g. SSC, HSC, BCS,
// BS, BCOM, MS, M. Phil., PhD). Show the listed
// qualifications in your browser like:

/* var qualifications = ["SSC", "HSC", "BCS", "BS", "BCOM", "MS", "M. Phil.", "PhD"];

var qualificationsList = prompt("Enter Search's")

if (qualificationsList === "") {
    alert("Please enter a qualification to search.");
}else if (qualificationsList === "qualifications" || qualificationsList === "Qualifications") {    
    document.write(`
    <h1>Qualifications:</h1>
    <ol>
        <li>${qualifications[0]}</li>
        <li>${qualifications[1]}</li>
        <li>${qualifications[2]}</li>
        <li>${qualifications[3]}</li>
        <li>${qualifications[4]}</li>
        <li>${qualifications[5]}</li>
        <li>${qualifications[6]}</li>
        <li>${qualifications[7]}</li>
    </ol>
        
        `);
} else {
    alert("No qualifications found.");
} */

// !!!   ${qualifications.map(qualification => `<li>${qualification}</li>`).join('')}  !!!

//_______________________________________________________________________

/* var student = ["Michal", "John", "Tony"]
var marks = [320,430,270]

console.log("Score of " + student[0] + " is " + marks[0] + ". Percentage: " + (marks[0]/500)*100 + "%");
console.log("Score of " + student[1] + " is " + marks[1] + ". Percentage: " + (marks[1]/500)*100 + "%");
console.log("Score of " + student[2] + " is " + marks[2] + ". Percentage: " + (marks[2]/500)*100 + "%");
 */

//----------------------------------------------------------------------


// 14-16   QUESTION NO ''' 9 '''


/* var colors = ["red", "green", "blue", "yellow", "orange"];

alert("Current colors: " + colors.join(", "));
var userColor = prompt("Enter a color to add to the beginning of the array:");

if (userColor) {
    colors.unshift(userColor);
    alert("Updated colors: " + colors.join(", "));
}
var ColorEnd                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             = prompt("Enter a color to add to the end of the array:");
if (ColorEnd) {
    colors.push(ColorEnd);
    alert("Updated colors: " + colors.join(", "));
} var newColors = prompt("Enter another color;")
  var newcolors2 = prompt("Enter one more color;")

  if (newColors && newcolors2){
    colors.unshift(newColors);
    colors.unshift(newcolors2);
    alert("Updated colours;" + colors.join(", "));
  }colors.shift();
alert("Updated colors after removing the first color: " + colors.join(", "));

colors.pop();
alert("Updated colors after removing the last color: " + colors.join(", "));

var indToAdd = +prompt("Enter the index where you want to add a color:");
var colorToAdd = prompt("Enter the color you want to add:");

if (indToAdd >= 0 && indToAdd < colors.length && colorToAdd) {
    colors.splice(indToAdd, 0, colorToAdd);
    alert("Updated colors: " + colors.join(", "));
} 

var indToRemove = +prompt("Enter the index where you want to remove a color:");
var numToRemove = +prompt("Enter the number of colors you want to remove:");    

if (indToRemove >= 0 && indToRemove < colors.length && numToRemove > 0) {
    colors.splice(indToRemove, numToRemove);
    alert("Updated colors: " + colors.join(", "));
}
 */

//_______________________________________________________________

//11.  Write a program to initialize an array with city names.
//   Copy 3 array elements from cities array to selectedCities
//   array.

/* var cities = ["karachi", 'Islamabad', "Quetta", "Peshawar", "Lahore"]

var SelCities = cities.slice(0,3)

document.write(`
    <h1>List of cities;</h1>
    ${cities} <br>
    <h1>Selected cities;</h1>
    ${SelCities}
    `) */

//_____________________________________________

    /* var arr = ['This' ,  'is' ,  'my' ,  'cat'];

    console.log(arr);
    console.log(arr.join(" "));
    console.log(arr.join(" - ")); */

//__________________________________________________________


/* 
     var devices = ["Keyboard", "Mouse", "Moniter", "PC"]
    document.write(`
        <h3>IN their orignal order</h3>
        <ul>
        <li>${devices.join(" Out:")}</li>
        </ul>

        <h3>IN their Reversed order</h3>
        <ul>
        <li>${devices.sort().reverse().join(" Out:")}</li>
        </ul>
        `)  */

//_________________________________________________

        /* var phoneManif = ["Apple","Samsung", "Motorola", "Nokia", "Sony", "Haier"]

        document.write(`
            <h2>List Of Manifacturers</h2>
            <ol>
            <li>${phoneManif[0]}</li>
            <li>${phoneManif[1]}</li>
            <li>${phoneManif[2]}</li>
            <li>${phoneManif[3]}</li>
            <li>${phoneManif[4]}</li>
            <li>${phoneManif[5]}</li>

            </ol>
            `) */