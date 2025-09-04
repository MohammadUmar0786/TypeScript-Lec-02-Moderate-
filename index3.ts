// Non-Primitive Datatypes

// Array
let arr:number[] = [2,5,3,7];
let arr2:string[] = ["Rahul", "Rohit"];
let arr3:boolean[] = [true,false];

//arr = ["Ajay", 4, "Sohan"] // error 

//arr2 = ["Umar", 9, true] // error

let arr4:(number | string | boolean)[] = ["Rohan", "Sohan", true, 786, 990, false];

// Tuple
let tuple:[string,number,boolean] = ["Rohit", 10, true];

// Objects
// Inline way
let obj1:{name:string,age:number,gender:string} = {
    name:"Rahul",
    age:27,
    gender:"male"
}

// Second way
let obj2:{name:string,age:number,gender:string};  // Only declared variable with type, like:- age:number; 
obj2 = {
    name:"Umar",
    age:23,
    gender:"male"
}

// Third way: Using Type Alises (More clear way)

type student = {
    name:string,
    roll_no:number
}

// s1 obj of student type
let s1:student = {
    name:"Umar",
    roll_no:786
}

/* Fourth way: Using interface keyword 
(Recomended way bcoz it's more powerful, can write same name interface multiple time.
which will merge both interface values in a single one, if we want to give more variable
then it's easily possible here to add more varaible in a existing obj using interface).
So, avoid to use type way of obj, use this interface way
It is also more optimized the alias one, means compilation(translation) process takes less time, 
fast.
*/

interface admin{
    name:string,
    age:number
}

interface admin{
    id:number,
    married:boolean
}

// a1 obj of admin type
let a1:admin = {
    name:"Sameer",
    age:20,
    id:786,
    married:false
}


