// funcion para numero par o impar regular
function regular(num) { 
    if (num % 2 === 0) {
        return "par";
     } else {
        return "impar";
    }
}

console.log(regular(4)); // "par"
console.log(regular(7)); // "impar"


// funcion irregular
const irregular = num => num % 2 === 0 ? "par" : "impar";

console.log(irregular(4)); // "par"
console.log(irregular(7)); // "impar"

