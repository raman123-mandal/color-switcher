/*function addtwoNumber(num1,num2){
    result = num1+num2;
    return result;

}
result=addtwoNumber(3,5);
console.log("result:",result);
*/
function loginUserMessage(userName){
    if(!userName){
        console.log("please enter your username");
        return;
    }
    return `${userName} just logged in`;
}
let name="sumint"
console.log(loginUserMessage(name));
function one(){
    two()
    console.log("one");
   
}
function two(){
    three()
    console.log("two");
    
}
function three(){
    console.log("three");
}
one()

// funtion with object
const jsuser={
      name:"ramanjeet",
      age:18,
      email:"ramanjeetmandal123.com"}
function handleObject(anyObject){
    console.log(`username is ${anyObject.name} and age is ${anyObject.age}`)
}
handleObject({
    name:"rahul",
    age:20,
})
handleObject(jsuser);

// function with array

const arrays=[100,200,300,400,500];
function returnsecondvalue(getarray){
    const i=1;
    return getarray[i];
}
console.log(returnsecondvalue(arrays))

function returnthirdvalue( arr){
    const i=2;
    return arr[i];
}
const arr=[1,2,3,4,5];
console.log(returnthirdvalue(arr))
