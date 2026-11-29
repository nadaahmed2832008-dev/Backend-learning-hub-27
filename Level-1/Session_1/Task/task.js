/*
 * The Great Pizza Disaster of 2026 🍕
 *
 * Ahmed is starving at 2 AM, and Khaled the delivery guy
 * has lost his way because his GPS stopped working.
 * Help Khaled deliver the pizza before it turns into a frisbee!
 */

// ==========================================
// 1️⃣ Values & Variables
// ==========================================

let studentName = "Ahmed"; 
const pizzaFlavor = "pepperoni";




// ==========================================
// 2️⃣ Data Types
// ==========================================

let hungerLevel = 10;
let isPizzaHot = true;
let deliveryAddress = "Al Obour City";
console.log(typeof hungerLevel);
console.log(typeof isPizzaHot);
console.log(typeof deliveryAddress);


// ==========================================
// 3️⃣ Type Conversion & Coercion
// ==========================================

let orderTotal = Number("85");
orderTotal += 15;
let extraTip = Number(true);
orderTotal += extraTip;
console.log(orderTotal);



// ==========================================
// 4️⃣ Basic Operators
// ==========================================

let totalBill = 100 + 30;
let minutesWaiting = 45 + 15;
if(minutesWaiting % 2 == 0){
    console.log("Even");
}
else{
    console.log("odd");
}



// ==========================================
// 5️⃣ Operator Precedence
// ==========================================

let num1 = 2 + 3 * 4 - 1;
console.log(num1);
let num2 = (2 + 3) * (4 - 1);
console.log(num2);


// ==========================================
// 6️⃣ If / Else Statements
// ==========================================

if(isPizzaHot && hungerLevel > 7){
    console.log("OPEN THE DOOR AND SPRINT");
}
else if(hungerLevel >= 5 && hungerLevel <= 7){
    console.log("Walk, you have dignity");
}
else{
    console.log("Order sushi next time");
}



// ==========================================
// 7️⃣ Statements & Expressions
// ==========================================

//Expression produces a boolean value (True / False)
let result = hungerLevel > 5;

//Statement performs an action based on a condition
if(hungerLevel > 5){}


// ==========================================
// 8️⃣ Strings
// ==========================================

console.log(pizzaFlavor.toUpperCase());
let size = pizzaFlavor.length;
console.log(size);
console.log(pizzaFlavor.includes("pepper"));



// ==========================================
// 9️⃣ Template Literals
// ==========================================

console.log(`${studentName} is waiting for a ${pizzaFlavor} pizza, it costs ${totalBill} pounds. He waited for ${minutesWaiting} minutes!`);

// ==========================================
// 🔟 Intro to Arrays & Objects
// ==========================================

let toppings = ["cheese" , "olive" , "mushroom"];
let order = {
    customer : "Ahmed",
    flavor : "pepperoni",
    isDelivered : false,
};
order.isDelivered = true;

// ==========================================
// 1️⃣1️⃣ Functions & Arrow Functions
// ==========================================

// Calculates the final amount by adding the pizza price and Khaled's tip
function calculateTotal(price , tip){
    return price + tip;
}
const calculateTotalArrow = (price , tip) => price + tip;
console.log(calculateTotal(100, 30));
console.log(calculateTotalArrow(100, 30));


// ==========================================
// 1️⃣2️⃣ Loops
// ==========================================

let stops = ["Ahmed", "Sara", "Mona", "Tarek"];
for(let i=0; i<stops.length; i++){
    console.log("Deliver to: " + stops[i]);

  if (stops[i] === "Ahmed") {
    break;
  }
}


// ==========================================
// 1️⃣3️⃣ Comments
// ==========================================




// 🍕 GOOD LUCK! HELP KHALED DELIVER AHMED'S PIZZA! 🍕
