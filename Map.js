//Map is object in which we can add the element 
const map=new Map();
console.log(typeof(map));
map.set('IN',"India");
map.set('USA',"United State Of America");
map.set('FR',"France");
console.log(map);

for(const key of map){
    console.log(key);
}
// it is give key and value both
console.log(typeof(map));
for(const [key ,value] of map){
    console.log(key,':-',value);
}
//it is give only value
for(const [key,value] of map){
    console.log(value);
}

// map keys , value and keysvalue pair convert into array
let recipeMap = new Map([
    ['Apple', 100],
    ['Banana', 50]
  ]);
  
  console.log("Iterate keys in Map :");
  for (let vegetable of recipeMap.keys()) {
    console.log(vegetable);
  }
  
  
  console.log("Iterate values in Map :");
  for (let amount of recipeMap.values()) {
    console.log(amount);
  }
  
  console.log("Iterate key and value in Map :");
  for (let entry of recipeMap) { 
    console.log(entry);
  }
  const myobject={
    js:'javascript',
    python:'python',
    cpp:'cpp'
  }
  for(const key in myobject){
      console.log(`${key} shortcute is for ${myobject[key]}`);
  }
  