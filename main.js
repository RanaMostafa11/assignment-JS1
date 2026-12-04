// 1
// var userName = window.prompt("enter your name:");
// var age = Number( window.prompt("enter your age:"));
// var birthYear = 2026 - age;

// console.log("Hello " + userName + "! you are " + age + " years old and you were born around " + birthYear)




// 2
// var egp = Number(window.prompt("enter amount in EGP"));
// var usd = egp / 47.22;
// var eur = egp / 54.35;
// var gbp = egp /61.95;

// console.log(egp + " EGP = $ " + usd +" USD, " + eur +" EUR, "+ gbp +" GBP " );




// 3
// var num = Number(window.prompt("enter any number"));

// if(num %2 ==0){
//     console.log(num + " is an even number");
// }
// else{
//     console.log(num + " num is odd number");
// }




// 4
// var hour = 18;
// if(hour <= 11){
//     console.log("good morning");
// }
// else if(hour <=17){
//     console.log("good afternoon")
// }
// else{
//     console.log("good night")
// }




// 5
// var mathScore = Number(window.prompt("enter math score"));
// var englishScore = Number(window.prompt("enter english score"));
// var arabicScore = Number(window.prompt("enter arabic score"));
// var average = ( mathScore + englishScore + arabicScore ) /3;

// if(average >= 50){
//     console.log("average: " + average + ", status: pass");
// }
// else{
//     console.log("average: " + average + ", status: fail");
// }






// 6
// var firstNumber = Number(window.prompt("enter first number"));
// var secondNumber = Number(window.prompt("enter second number"));
// var operator = window.prompt("enter an operator");

// // catch the result
// var result;

// switch(operator){
//     case "+":
//         result = firstNumber + secondNumber;
//         console.log(firstNumber + " + " + secondNumber + " = " + result);
//         break;
//     case "-":
//         result = firstNumber - secondNumber;
//         console.log(firstNumber + " - " + secondNumber + " = " + result);
//         break;
//     case "*":
//         result = firstNumber * secondNumber;
//         console.log(firstNumber + " * " + secondNumber + " = " + result);
//         break;
//     case "/":
//         result = firstNumber / secondNumber;
//         console.log(firstNumber + " / " + secondNumber + " = " + result);
//         break;
//     default:
//         console.log("invalid operator");
// }




// 7
// var num = Number(window.prompt("enter a number:"));
// for( var i=1; i<=10; i++){
//     var result = num*i;
//     console.log(num + "x" + i + " = " + result);
// }




// 8
// for(var i=2; i<= 10; i+=2){
//     console.log(i);
// }
// 8 another solution
// for(var i=2; i<= 10; i= i+2){
//     console.log(i);
// }




// 9
// var res = 1;
// for (var i=1 ; i<=5 ; i++){
//     res = res*i;
// }
// console.log(res)




// 10
// var n = 1;
// while (n*n <= 50){
//     n++;
// }
// console.log(n);





// 11
// var num1= Number(prompt("enter first number:"));
// var num2= Number(prompt("enter second number:"));
// // نجمعهم الاول في متغير واحد منهم
// num1= num1 + num2;
// // مجموعهم ناقص الرقم التاني القيمة القديمة فهتتخزن في القيمة الجديدة جوا num2
// num2 = num1 - num2;
// // و قيمة الرقم الاولاني هنطرحها من الرقم التاني الجديد
// num1 = num1 - num2;

// console.log("after swaping: num1= " +num1+ ", num2 = " +num2);





// 12
// var age = Number(prompt("enter your age"));
// var hasTicket = prompt("do you have a ticket?(yes/no)");

// if (age >= 18 || hasTicket == "yes"){
//     console.log("access granted: true");
// }
// else{
//     console.log("access granted: false")
// }





// // 13
// var a = Number(prompt("enter first number:"));
// var b = Number(prompt("enter second number:"));
// var c = Number(prompt("enter third number:"));

// if (a >= b && a >= c){
//     console.log("largest number is: " +a);
// }
// else if (b >= a && b >= c){
//     console.log("largest number is: " +b);
// }
// else{
//     console.log("largest number is: " +c)
// }





// 14
// var hours = Number(prompt("enter hours:"));
// var rate = Number(prompt("enter rate:"));
// // نبدأهم بزيرو
// var regular=0;
// var overTime=0;

// // مفيش زيادة
// if(hours <=40 ){
//     regular= hours * rate;
// }
// else{
//     regular = 40 * rate;
//     // 
//     overTime = (hours - 40 ) * rate * 1.5;

// }
// var total = regular + overTime;

// console.log("regular: $ " + regular+ " ,overtime: $ "+ overTime+ ",total: $ "+total);





// 15
// var w = Number(prompt("enter your weight in kg:"));
// var h = Number(prompt("enter your height in m:"));
// var bmi = w / (h*h);
// var category= "";

// if (bmi < 18.5) {
//     category = "Underweight";
//   } else if (bmi < 25) {
//     category = "Normal weight";
//   } else if (bmi < 30) {
//     category = "Overweight";
//   } else {
//     category = "Obese";
//   }
  
//   console.log("BMI: " + bmi + " - " + category);





// 16
// var amount= Number (prompt("enter purchase amount: "));
// var tax= amount * 0.10;
// var discount= 0;

// if(amount > 100){
//     discount = amount * 0.05;
// }

// var finalPrice= amount + tax - discount;
// console.log("subtotal: $" + amount + ", tax: $"+ tax + ", discount: $" + discount+ ", final price: $"+ finalPrice);






// 17
// var currentBalance = 500;
// var operation = Number(prompt("choose operation: 1-balance, 2-withdraw, 3-deposite"));

// switch(operation){
//     // مسألش عن ال amount و منطقي عشان بس عايز يعرف رصيده كام
//     case 1:
//         console.log("your balance is: $" + currentBalance);
//         break;

//     case 2:
//         var withdrawAmount = Number(prompt("enter amount to withdraw:"));
//         currentBalance = currentBalance - withdrawAmount;
//         console.log("Withdrew $" + withdrawAmount + ". New balance: $" + currentBalance);
//     break;

//   case 3:
//     var depositAmount = Number(prompt("Enter amount to deposit:"));
//     currentBalance = currentBalance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + currentBalance);
//     break;

//   default:
//     console.log("Invalid operation");
// }





// 18
// for(var i = 1 ; i<= 100; i++){
//     if(i % 3 == 0 && i % 5 ==0){
//         console.log("fizzbuzz");
//     }
//     else if(i % 3 == 0){
//         console.log("fizz");
//     }
//     else if (i % 5 == 0){
//         console.log("buzz");
//     }
//     else{
//         console.log(i)
//     }

// }





// 19
// for (var i = 1; i <= 5; i++) {  
//     var stars = "";
  
//     // معتمد على رقم ال row
//     for (var j = 1; j <= i; j++) { 
//       stars = stars + "*";
//     }
  
//     console.log(stars);
//   }




// 20
//  احنا الاول مش هنحولها لرقم هنسيبه srtring عشان نعرف نحدد lenght
// var num = prompt("enter a number:");
// var sum=0;

// for(var i=0 ; i< num.length; i++){
//     // index
//     sum+=  Number(num[i]);
// }
// console.log("sum of digits: " +sum);



