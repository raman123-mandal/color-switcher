const array=[1,2,3,4];
const initialvalue=0;
let total=array.reduce((accumulator,currentvalue)=>accumulator+currentvalue,initialvalue);
console.log(total);
// With the help of function
total=array.reduce(function(accumulator,currentvalue) { return accumulator+currentvalue},initialvalue);
console.log(total);
// Shoping Cart
const shoppingCart=[
    {
        itemName:'js course',
        price:2999
    },
    {
        itemName:'py course',
        price:999
    },
    {
        itemName:'Data Science',
        price:12999
    }
]
const priceToPay=shoppingCart.reduce((accumulator,currentvalue)=> accumulator+currentvalue.price,initialvalue);
console.log(priceToPay);
