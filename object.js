/*const mysym = Symbol("key1");
const jsuser={
    name: "Ramanjeet",
    age:20,
    "fullName":"Ramanjeet Mandal",
    location:"Dharbhanga",
    email:"raman@gmail.com",
    isloggedIn:true,
    lastLogginDays:["moday","Tuesday"],
    [mysym]: "yourkey1"
}
console.log(jsuser);
console.log(jsuser.email);
//console.log(jsuser.[fullName]);
//console.log(jsuser.[mysym]);
jsuser.email="raman@gpt.com";
console.log(jsuser);
Object.freeze(jsuser);
jsuser.age=21;// age will not change because object is freeze
console.log(jsuser.age);*/

const tinder={
    name:"Raman",
    age:18,
    email:"raman@tinder.com"
}
tinder.greeting=function(){
    console.log("Hello tinder user")
}
console.log(tinder.greeting())
tinder.greetingTwo=function(){
    console.log(`hello tinder user, ${this.name} `)
}
console.log(tinder.greetingTwo())

const tinderuser= new Object();
tinderuser.id="abe123";
tinderuser.name="summy";
tinderuser.isloggeIn=false;
console.log(tinderuser)

const regularUser={
    email:"some@gmail.com",
    fullname:{
        userfullname:{
            firstname:"Ramanjeet",
            lastname:"Mandal"
        }
    }
}
console.log(regularUser.fullname);
console.log(regularUser.fullname.userfullname);
console.log(regularUser.fullname.userfullname.firstname);


// How to combine the objects

const obj1={1:"a",2:"b"};
const obj2={3:"a",4:"c"};
// first method to add
const obj3={obj1,obj2};
console.log(obj3)
//second method to add
const obj4=Object.assign(obj1,obj2);
console.log(obj4);
// third method to add
const obj5={...obj1, ...obj2};
console.log(obj5); 
console.log(Object.keys(obj5));
console.log(Object.values(obj1));
console.log(obj1.hasOwnProperty('isloggedIn'));
console.log(Object.entries(obj1))
 
//Object in array

const user=[{
    id:123,
    email:"rama@gmail.com"
},
{
    id:124,
    email:"ram@gmail.com"
},
{
    id:125,
    email:"rohit@.com"
}
]
console.log(user[1].email)
console.log(user[1].id)

const course={
    courseInstructore :  "Hitesh",
    courseName :"js in hindi",
    free :"free"
}
const {courseInstructore}=course;
console.log(courseInstructore);
const {courseInstructore:instructore}= course;
console.log(instructore);

// Array in object
const mycoding=[{
    languageName:'java script',
    languagefilename:'js'
},
{
    languageName:'python',
    languagefilename:'py'
}
]
mycoding.forEach((item)=>console.log(item.languageName))
