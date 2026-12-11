/* ============================================
   Am Farouk's Koshary Cart Goes Digital
   Solution file 
============================================ */

// ---------- 1️⃣ Sync vs Async — Why Bother? ----------

// Blocking version
/*function cookRice(){
   console.log("Rice starting...");
   for(let i=0; i<=1e9; i++){}
   console.log("Rice Done!");
}
cookRice();
console.log("Am Farouk yells at the next customer");

// Non-blocking version

function cookRiceAsync(){
   console.log("Rice starting...");
   setTimeout(()=>{
      console.log("Rice Done!");
   } , 2000);
}
cookRiceAsync();
console.log("Am Farouk yells at the next customer");*/

// ---------- 2️⃣ Callbacks — The Rice Guy Finally Calls Back ----------
/*function orderRice(callback: (messege:string) => void){
   console.log("Calling the rice supplier...");
   setTimeout(()=>{
      callback("Rice delivered!");
   } , 1000);
}
orderRice((message) =>{
   console.log(message);
});
console.log("Am Farouk keeps serving customers while waiting");*/






// ---------- 3️⃣ Promises — Promising the Customer Their Order ----------

/*const koshariOrder = new Promise((resolve, reject) => {
   setTimeout(() =>{
      console.log("Order Ready!");
   }, 2000);
});
koshariOrder.then((result) => {
   console.log(result);
})
.catch((error) => {
   console.log(error);
});
const sauceOrder = new Promise((resolve , reject) =>{
   reject("WE are out of da2a!");
});
sauceOrder.catch((error) => {
   console.log(error);
});*/





// ---------- 4️⃣ Promise Chaining — The Full Order Pipeline ----------

function getRice(): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Rice ready");
    }, 1000);
  });
}
function getChickpeas(rice : string):Promise<string>{
   return  new Promise((resolve) => {
      setTimeout(()=>{
         resolve("Chickpeas ready, rice was: " + rice);
      } , 1000);
   });
}
function getSauce(chickpeas:string):Promise<string>{
   return new Promise(resolve => {
      setTimeout(() => {
         resolve("Sauce added, previous: " + chickpeas);
      } , 1000);
   });
}
getRice().then((rice) => {
   return getChickpeas(rice);
})
.then((chickpeas) => {
   return getSauce(chickpeas);
})
.then((finalOrder)=> {
   console.log("Complete order:", finalOrder);
})
.catch((error) => {
    console.error("Order failed:", error);
  });


// ---------- 5️⃣ Async/Await — Am Farouk Learns to Chill ----------
async function makekoshari(){
   try{
      const rice = await getRice();
      const chickpeas = await getChickpeas(rice);
      const finalOrder = await getSauce(chickpeas);
    console.log("Complete order:", finalOrder);
   }
   catch(error){
      console.error("Order failed:", error);
  }
}
makekoshari();


