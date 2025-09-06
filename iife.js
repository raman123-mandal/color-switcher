(function(){
    console.log("dc is connected");
})();
(()=>{
    console.log("iife is connected");
})();
((name)=>{
    console.log(`${name} is connected`)
})("raman");
