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
