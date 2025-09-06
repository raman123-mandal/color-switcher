//without {} 
const arr=[10,20,30,40,50,60];
let newArr=arr.filter((num)=>num>=40);
console.log(newArr);
//with {}
newArr=arr.filter((num)=>  {return num<=40});
console.log(newArr);
// with the help of ' if ' condition
arr.forEach((num)=>{
    if(num>=20){
        newArr.push(num);
    }
})
console.log(newArr);

//apply on object
const books=[
    {
        title:'Book one',genre:'fiction',publish:1998,edition:2001 
    },
    {
        title:'Book two',genre:'Non fiction',publish:1985,edition:2010
    },
    {
        title:'Book three',genre:'history',publish:1985,edition:2014
    },
    {
        title:'Book four',genre:'history',publish:1990,edition:2009
    },
    {
        title:'Book five',genre:'fiction',publish:1920,edition:2007
    }
]
let userBook=books.filter((bk)=>bk.genre === 'history');
console.log(userBook);
userBook=books.filter((bk)=>{
    return bk.genre ==='history' && bk.publish===1990
})
console.log("Book genre is history and publish in 1990:",userBook);
// Apply on map
const mynum=[1,2,3,4,5,6,7,8,9];
let newNums=mynum.map((num)=> num+10);
console.log("Set of new numbers is :",newNums);

// chaining
newNums=mynum.map((num)=> num*10).map((num) => num+1).filter((num)=> num>=30);
console.log("After apply chaining:",newNums);
