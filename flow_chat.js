const userloggedIn= true;
const debitCard=true;
const loggedInFromGoogle=false;
const loggedInFromEmail=true;
if(userloggedIn && debitCard && 2==2){
   console.log("Allow to buy the course");
}
if(loggedInFromGoogle||loggedInFromEmail){
    console.log("user loogedIn");
}
// for loop
for(let i=1;i<=10;i++){
    console.log(`Table of ${i}`);
    for(let j=1;j<=10;j++){
        console.log(i +'*'+ j+'='+ i*j);
    }
}
//while loop
let i=0;
while(i<10){
    console.log(i);
    i++;
}
// do while loop
let score=1;
do{
    console.log(`score is ${score}`);
    score++;
}
while(score<=10)

// for of loop
//convert array  into object;
// it is also apply on string but not convert into object;
const arr=[10,20,30,40,50];
for(const num of arr){
    console.log(num);
}
console.log(typeof(arr));
const greeting="hello world";
for(const greet of greeting){
    console.log(`Each char is ${greet}`);
}
console.log(typeof(greeting));

// for in loop 
// it is maninly use on object;
const myobject={
    js:'javascript',
    cpp:'c++',
    rb:'ruby',
    swift:'swift by apple'
}
for(const key in myobject){
    console.log(`${key} shortcut is for ${myobject[key]}`);
}
const programing=["js","py","C","c++"];
for(const key in programing){
    console.log(`Index at ${key}, value is ${programing[key]}`);
}


// For Each loop
 const coding =['js','py','java','c#'];
 coding.forEach(function(val){
    console.log(val);
 })

 // for Each loop use with arrow 
coding.forEach((item) =>{
    console.log(item);
})
coding.forEach((item,index,arr)=>{
    console.log(item,index,arr);
})
// for each loop use with printme
function printMe(item){
    console.log(item);
}
coding.forEach(printMe);