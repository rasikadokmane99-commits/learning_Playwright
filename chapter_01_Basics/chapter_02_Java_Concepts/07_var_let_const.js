// var, let, const

// var - Function Scoped

 var a = 10; // Global Scope
console.log(a);

// Defination of the function
 function printHello(){
        console.log("Hello TheTestingAcademy!");
        var a = 20; // Local Scope
        console.log(a);
       if(true){
             var a = 30;
             console.log(a); // 30
         }
         console.log("F ->",a);
 }

printHello();

console.log(typeof null);

console.log(typeof undefined);

console.log(typeof NaN);

let c;
console.log(c);

const arr = [1, 2, 3]; arr.push(4); console.log(arr);

console.log(2 ** 3);

console.log('5' + 3);

console.log(true + true);

console.log(0 || 'hello');

console.log(0 ?? 'hello');

if ('') 
{ console.log('yes'); } 
else { console.log('no'); }

console.log(Boolean([]))