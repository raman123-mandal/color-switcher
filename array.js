let fruit = ["mango ", "orange"];
let veg = ["bringel ","tamato"]
//method of array---
/*
console.log(fruit)
console.log(veg)
fruit.push("lichi")
veg.pop()
veg.unshift("carrot");
fruit.shift();
console.log(fruit);
console.log(veg);
console.log(fruit.length);
console.log(veg.indexOf("carrot"));
console.log(fruit.includes("lichi"));
// some interesting thing---
*/
fruit.push(veg);
console.log(fruit);
console.log(fruit[2][1]);
// concat() method ----
fruitveg=fruit.concat(veg);
console.log(fruitveg);
const vegfruit=[...fruit,...veg];
console.log(vegfruit)
//flat() method---
//const arry=[1,2,3,[4,5,6],7,[6,7,[4,5]]];
//const another_array = array.flat(Infinity);
//console.log(another_array);
 
// from method----
console.log(Array.from("Ramanjeet"))

// of() method---
let score1=100;
let score2= 200;
let score3= 300;
console.log(Array.of(score1,score2,score3));

// forEach() method---
fruit.forEach(fr=>console.log(fr));
//let upperCasefruit=fruit.map(fruit=>fruit.toUpperCase())

// filter( ) method--
//const heroes = ["mithun","ajay","jackey","hritikroushan"]
//let bigheroes=heroes.filter(hero => hero.length>5);
//console(bigheroes);

// find(),findIndex() method---
let numbers=[10,30,20,40,50,60,80];
let result= numbers.find(num =>num > 40);
console.log(result);
let index=numbers.findIndex(num => num > 40);
console.log(index)

//slice(),splice() method---
let rooms= ["first","third","second","fourth","sixth"];
let newroom= rooms.slice(0,3);
console.log(newroom);
rooms.splice(0,2,"seventh");
console.log(rooms)

// join() , split() methode -----

let str=rooms.join(",");
console.log(str);
let string="hello world".split(" ");
console.log(string);

// sorting and revesing method----
let val=[10,30,20,40,30,80,50,60];
console.log(val.sort());
console.log(val.reverse());
//console.log(val.sort(a,b)=>a-b);