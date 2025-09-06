const user = {
  name: "John",
  age: 30,
  welcomeMessage: function() {
    console.log(`Hello, mr ${this.name} welcome to the site!`);
  }
};
user.welcomeMessage(); // Output: Hello, mr John welcome to the site!

/*const chai(){
    let username="raman";
    let age=20;
    console.log(this.username)
    console.log(this.age)
}
chai();
const chai2=function(){
    let username="raman";
    let age=20;
    console.log(this.username)
    console.log(this.age)
}
chai2();
const chai3=()=>{
    let username="raman";
    let age=20;
    console.log(this.username)
    console.log(this.age)
}*/
const chai4=(a,b)=>{
    return a+b;
}
console.log(chai4(2,3));
const chai5=(a,b)=>(a*b);
console.log(chai5(2,3));
const insta_user={
    name:"raman",
}
const addtow=(a,b)=>({username:"raman"});
console.log(addtow(2,3));
