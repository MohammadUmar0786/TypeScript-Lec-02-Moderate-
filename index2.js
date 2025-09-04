"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
// Difference btw any type & unknown:
// any type
let money; // any type variable
money = 20;
console.log(money.toUpperCase()); // No error
/* Above in any type, if we are doing
an operation of uppercase on number type value
, then it not giving any error, it's exceuting it smoothly
*/
// unkown type
let val2;
val2 = 102;
//console.log(val2.toUpperCase()); // giving error
val2 = "Rohit";
if (val2 === 'string')
    console.log(val2.toUpperCase()); // no error
/* So, this is the main difference btw the any type
    and unknown type.
*/
//# sourceMappingURL=index2.js.map