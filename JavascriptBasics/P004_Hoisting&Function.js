testsignup(); //will work because it is a function declaration and hoisted
//testlogin(); wont work because it is a function expression and not hoisted
//testlogout(); wont work because it is a function expression and not hoisted

function testsignup()
{ 
console.log("signup test function called");
}

let testlogin = function()
{
console.log("login test function called");
}

let testlogout = () =>
{
    console.log("logout test function called");
}

testsignup();
testlogin();
testlogout();

console.log("Before declaring y");
//console.log(y); //ReferenceError: Cannot access 'y' before initialization
let y = 10;
console.log(y);

console.log("Before declaring x");
console.log(x); //undefined because of hoisting
var x = 20;
console.log(x);