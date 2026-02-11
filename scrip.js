// CREACIÓN DE ARRAYS


// Array literal
let arr = [1, 2, 3];

// Array.from()
let fromExample = Array.from("hola"); // ["h", "o", "l", "a"]

// Array.of()
let ofExample = Array.of(5); // [5]

// Array.isArray()
console.log(Array.isArray(arr)); // true




// AGREGAR Y ELIMINAR ELEMENTOS


let numeros = [1, 2, 3];

// push() → agrega al final
numeros.push(4); // [1,2,3,4]

// pop() → elimina el último
numeros.pop(); // [1,2,3]

// unshift() → agrega al inicio
numeros.unshift(0); // [0,1,2,3]

// shift() → elimina el primero
numeros.shift(); // [1,2,3]

// splice() → eliminar/agregar/reemplazar
numeros.splice(1, 1); // elimina 1 elemento desde índice 1



// COPIA Y TRANSFORMACIÓN


let base = [1, 2, 3];

// slice() → copia una parte
let copia = base.slice(0, 2); // [1,2]

// map() → transforma cada elemento
let dobles = base.map(n => n * 2); // [2,4,6]

// filter() → filtra elementos
let pares = base.filter(n => n % 2 === 0); // [2]

// reduce() → reduce a un solo valor
let suma = base.reduce((acc, n) => acc + n, 0); // 6

// flat() → aplana arrays anidados
let anidado = [1, [2, 3]];
anidado.flat(); // [1,2,3]

// flatMap() → map + flat
base.flatMap(n => [n, n * 2]); // [1,2,2,4,3,6]



// BÚSQUEDA

let edades = [15, 18, 21];

// find() → primer elemento que cumple condición
edades.find(e => e >= 18); // 18

// findIndex() → índice del primero que cumple
edades.findIndex(e => e >= 18); // 1

// includes() → verifica existencia
edades.includes(18); // true

// indexOf() → índice
edades.indexOf(18); // 1

// lastIndexOf() → última aparición
[1,2,1].lastIndexOf(1); // 2



// ITERACIÓN

let lista = [1, 2, 3];

// forEach() → recorrer
lista.forEach(n => console.log(n));

// some() → ¿al menos uno cumple?
lista.some(n => n > 2); // true

// every() → ¿todos cumplen?
lista.every(n => n > 0); // true



// ORDEN Y REVERSA


let desordenado = [3, 1, 2];

// sort() → ordena (modifica original)
desordenado.sort((a, b) => a - b); // [1,2,3]

// reverse() → invierte
desordenado.reverse(); // [3,2,1]

// toSorted() → ordena sin modificar
[3,1,2].toSorted((a,b)=>a-b); // [1,2,3]

// toReversed() → invierte sin modificar
[1,2,3].toReversed(); // [3,2,1]

// toSpliced() → versión moderna de splice sin modificar
[1,2,3].toSpliced(1,1); // [1,3]



// CONVERSIÓN

let palabras = ["Hola", "mundo"];

// join() → convierte a string
palabras.join(" "); // "Hola mundo"

// toString()
palabras.toString(); // "Hola,mundo"

// concat() → unir arrays
[1,2].concat([3,4]); // [1,2,3,4]



// ACCESO

let valores = [10, 20, 30];

// at() → permite índice negativo
valores.at(-1); // 30




// A TENER EN CUENTA (O IMPORTANTE)

// length → tamaño del array
valores.length; // 3
