// ________________________________________________________chap 2________________________________________________________________

// 1.Declare a variable called username.
var username
// 2. Declare a variable called myName & assign to it a string that represents your Full Name.
var myName = "Amna Asif";
// 3. Write script to:
// a) Declare a JS variable, titled message.
var message
// b) Assign “Hello World” to variable message.
message = "hello world"
// c) Display the message in alert box.
alert(message);
// 4.Write a script to save student’s bio data in JS variables and show the data in alert boxes.
var studentName = "Amna Asif";
var studentAge = "14 years old";
var studentCourse = "web application development";
alert(studentName);
alert(studentAge);
alert(studentCourse);
// 5. Write a script to display the following alert using one JS variable:
var food = "PIZZA\nPIZZ\nPIZ\nPI\nP";
alert(food);
// 6. Declare a variable called email and assign to it a string that represents your Email Address (e.g. example@example.com). Show the message "My email address is example@example.com" in an alert box. (Hint: use string concatenation)
var email = "amna87998@gmail.com";
alert("My email address is " + email)
// 7. Declare a variable called book & give it the value “A smarter way to learn JavaScript”. Display the following message in an alert box: "I am trying to learn from the Book A smarter way to learn JavaScript"
var book = "A smarter way to learn JavaScript";
alert("I am trying to learn from the Book " + book);
// 8.Write a script to display this in browser through JS:
// "Yah! I can write HTML content through JavaScript"
console.log ("Yah! I can write HTML content through JavaScript");
// 9. Store following string in a variable and show in alert and browser through JS:
// “▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬”
var design = "▬▬▬▬▬▬▬▬▬ஜ۩۞۩ஜ▬▬▬▬▬▬▬▬▬";
alert(design);
console.log(design);
// ________________________________________________________chap 3________________________________________________________________

// 1.Declare a variable called age & assign to it your age. Show your age in an alert box.
var age = 20;
alert("I am " + age + " years old");
// 2.Ek variable bana kar track karein ke visitor ne webpage kitni dafa visit kiya hai, aur browser par "You have visited this site N times" show karein.
var visitCount = 0;
visitCount++;
alert("You have visited this site " + visitCount + " times");
// 3.  birthYear naam ka variable declare karke apna paidaish ka saal store karein, aur browser par birth year aur uski data type ka message display karein.
var birthYear = 2012;
console.log("My birth year is " + birthYear + " and data type of my declared variable is " + typeof(birthYear));
// 4.  Online clothing store ke visitor ka naam, product title, aur order quantity alag variables mein save karke browser par order summary show karein (jaise "John Doe ordered 5 T-shirt(s) on XYZ Clothing store")
var buyerName = "abc person";
var itemTitle = "Hoodie(s)";
var orderQty = 3;

console.log(buyerName + " ordered " + orderQty + " " + itemTitle + " on XYZ Clothing store");

// ________________________________________________________chap 4________________________________________________________________

// 1. Declare 3 variables in one statement.
var firstName, lastName, age;
// 2. Declare 5 legal & 5 illegal variable names.
//5 Legal Variable Names 
var userName;
var $price;
var _totalAmount;
var user1;
var my_first_variable;

//5 Illegal Variable Names 
// var 1user;       
// var user-name;    
// var var;         
// var user name;   )
// var @email;       

// 3.Display this in your browser:
// a) A heading stating “Rules for naming JS variables”
// b) Variable names can only contain ______, ______, ______ and ______. For example $my_1stVariable
// c) Variables must begin with a ______, ______ or _____. For example $name, _name or name
// d) Variable names are case _________
// e) Variable names should not be JS _________
console.log("Rules for naming JS variables");
console.log("Variable names can only contain letters, numbers, $ and _. For example: $my_1stVariable");
console.log("Variables must begin with a letter, $ or _ For example: $name, _name or name");
console.log("Variable names are case sensitive");
console.log("Variable names should not be JS keywords");

// ________________________________________________________chap 5________________________________________________________________


// 1.Write a program that takes two numbers & adds them in a new variable. Show the result in your browser.
var num1 = 3;
var num2 = 5;
var sum = num1 + num2;
console.log("Sum of " + num1 + " and " + num2 + " is " + sum);
// 2.Repeat task 1 for subtraction, multiplication, division & modulus.
var num1 = 10;
var num2 = 3;
console.log("Subtraction of " + num1 + " and " + num2 + " is " + (num1 - num2));
console.log("Multiplication of " + num1 + " and " + num2 + " is " + (num1 * num2));
console.log("Division of " + num1 + " and " + num2 + " is " + (num1 / num2));
console.log("Modulus of " + num1 + " and " + num2 + " is " + (num1 % num2));
// 3. Variable declaration, initialization, increment, addition, decrement, aur remainder step-by-step console mein dikhayein.
var num;
console.log("Value after variable declaration is: " + num);
num = 5;
console.log("Initial value: " + num);
num++;
console.log("Value after increment is: " + num);
num += 7;
console.log("Value after addition is: " + num);
num--;
console.log("Value after decrement is: " + num);
var remainder = num % 3;
console.log("The remainder is : " + remainder);
// ____________________________________________________________Done_________________________________________________________________