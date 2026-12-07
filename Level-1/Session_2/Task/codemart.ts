/*
 * Part 0 - The Buggy JavaScript
 *function calculateOrderTotal(items , discount){
    let total = 0;
    for(let i=0; i<items.length; i++){
        total += items[i].price * items[i].quantity;
    }
    return total - discount;
}
let order = {
    customer: "Layla",
    items: [{price: "250 EGP" , quantity: 2} , {price: 100 , quantity: 1}],
};
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);
 * 
 * 
 *
 * 
 */

// ============================================================
// Part 1 - Add Types
// ============================================================
/*function calculateOrderTotal(items:{price:number ; quantity:number}[] , discount:number): number{
    let total = 0;
    for (const item of items) {
        total += item.price * item.quantity;
    }
    return total - discount;
}*/
/*let order = {
    customer: "Layla",
    items: [{price: "250 EGP" , quantity: 2} , {price: 100 , quantity: 1}],
};
console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);*/






// ============================================================
// Part 2 - Order Status
// ============================================================

type OrderStatus = "pending" | "shipped" | "delivered" | "cancelled";
function canCancelOrder(status: OrderStatus): boolean{
    if(status === "pending" || status === "shipped"){
        return true;
    }
    else{
        return false;
    }
}
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
//console.log(canCancelOrder("refunded"));




// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

type WarehouseBin = [number , number];
let x: WarehouseBin = [4 , 12];
console.log(x);
/*let y: WarehouseBin = [12 , 'A'];
console.log(y);*/



// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product{
    id:string,
    name:string,
    price:number,
    costPrice:number;
}

interface OrderItem{
    product:Product,
    quantity:number;
}

interface Order{
    id:string,
    customer:string,
    items:OrderItem[],
    status:OrderStatus,
    shippedAt?:string,
    readonly createdAt: string;
}
// b) Create some data //

let product:Product={
    id:"101",
    name:"keyboard",
    price:500,
    costPrice:300,
};

let pendingOrder:Order = {
    id: "ord 1",
    customer: "Layla",
    items: [{product:product , quantity:2}],
    status:"pending",
    createdAt: new Date().toISOString()

}

// c) Ship it //

pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
//pendingOrder.status = "refunded";

// d) Test `readonly` //

//pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount: number = 0): number {
  let total = 0;
  for (const item of items) {
    total += item.product.price * item.quantity;
  }
  return total - discount;
}
console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================

function findProductById(id: string|number): Product | undefined{
    let normal_id: string;
    if(typeof id === "number"){
        normal_id = id.toString();
    }
    else{
        normal_id = id;
    }
    if(product.id === normal_id){
        return product;
    }
    return undefined;
}
console.log(findProductById("101"));
console.log(findProductById(101));
console.log(findProductById(999));

// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(items: T[]): T|undefined{
    if(items.length === 0){
        return undefined;
    }
    return items[0];
}
console.log(getFirst(pendingOrder.items));
console.log(getFirst(['A' , 'B' , 'C']));
console.log(getFirst<string>([]));

interface ApiResponse<T> {
  data: T;
  message: string;
}
const orderResponse: ApiResponse<Order> = {
    data: pendingOrder,
    message: "Order fetched successfully",
};

const productResponse: ApiResponse<Product> ={
    data: product,
    message: "Product fetched successfully",
};
console.log(orderResponse);
console.log(productResponse);

/*const badResponce: ApiResponse<Order> = {
    data: "Invalid Order",
    message: "Error",
};*/

// ============================================================
// Part 7 - Utility Types
// ============================================================

type NewProduct = Omit<Product , "id">;

type ProdcutPreview = Pick<Product , "id" | "name">;

type ProductUpdate = Partial<Omit<Product , "id">> & {readonly id?: string};

type PublicProduct = Omit<Product , "costPrice">;

const newProd: NewProduct = {
    name: "Mouse",
    price: 200,
    costPrice: 50,
};

const previewProd: ProdcutPreview = {
    id: "202",
    name: "Mouse",
};

const updateProd: ProductUpdate = {
    price: 250,
};

const publicProd: PublicProduct = {
    id: "202",
    name: "Mouse",
    price: 200,
};

console.log(newProd);
console.log(previewProd);
console.log(updateProd);
console.log(publicProd);

function createProduct(input: NewProduct): Product{
    return{
        id: Date.now().toString(),
        ...input
    };
}
const createdProd = createProduct(newProd);
console.log(createdProd);

function updateProduct(product: Product, changes: ProductUpdate): Product{
    return{
        ...product,
        ...changes,
    };
}
const updatedProd = updateProduct(product , {price: 650});
console.log("Original: " , product);
console.log("Updated: " , updatedProd);

function toPublicProduct(product: Product): PublicProduct{
    const{costPrice , ...publicData} = product;
    return publicData;
}
const publicResult = toPublicProduct(product);
console.log(publicResult);
//console.log(publicResult.costPrice);