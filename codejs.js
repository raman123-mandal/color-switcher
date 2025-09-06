const accountId=12345;
let accountEmail="ramanjeetmandal4619@gmail.com";
let accountPassword="123456"
let accountCity="darbhanga"
let accountState;
console.table([accountId,accountEmail,accountPassword,accountCity,accountState]);
let score="332";
console.log(typeof(score));
let valueInNumber=Number(score);
console.log(typeof(valueInNumber));
const id=Symbol('abc');
const anotherId=Symbol('abc');
console.log(id == anotherId)
let myObj={
    name:"Ramanjeet",
    age:12345
}
console.log(myObj.name);
console.log(myObj.age);
let userTwo=myObj;
userTwo.name="lali";
console.log(myObj.name);
console.log(userTwo.name);