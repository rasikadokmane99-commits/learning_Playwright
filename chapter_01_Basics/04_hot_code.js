

function add(a, b) {
    return a + b;
}

//console.log(add(5,10));

let result;
for (let i=0; i<100; i++){
    result = add(i, i+1);
}
console.log(result);