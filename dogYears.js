//create myAge variable 
const myAge = 33;

//Make variable that can change
let earlyYears = 2;

/*Multiplier for conversion to dogyears
  laterYears variable use TBD
*/
earlyYears = earlyYears * 10.5;
let laterYears = myAge - 2;

//Number of dog years accounted for by later years
laterYears *= 4;

//Find my age in dog years 
let myAgeInDogYears = earlyYears + laterYears; 


//Name in lowercase
myName = "Ben".toLowerCase();

//Final Output
console.log(`My name is ${myName}. I am ${myAge} years old in human
    years which is ${myAgeInDogYears} years old in dog years`)
