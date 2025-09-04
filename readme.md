<!-- Type Inference in TypeScript-->
=> Type Inference in TypeScript refers to the ability of the TypeScript compiler to automatically determine the type of a varaible based on the value assigned to it.
This means, that even if you don't explicity specify a type, TypeScript can infer the most appropriate type and apply it.

Example: 

let age = 25; // Typescript infers that age is of type 'number'
let name = "Rohit"; // Typescript infers that name is of type 'string'

=> It still give you error if you not mention type.

Example: let age = 23;
         age = "Twinty Three" // Error

=> So, we can say it also not mandatory for us to mention type as ts automatically decides type according to value.
=> This usecase is for them who don't want to mention type, which makes them not confortable in this format, so they can still get error which they want bcoz of ts compiler.   

<!-- Explicit Type Annotations -->
=> When we assigned type by our own

<!-- Implicit Type Annotations (like in Inference) -->
=> When it takes type by own acc. to value of variable


<!-- any type-->

=> If we don't initilize value + not giving type to our datatype, then it can take "any" type, means now it behaves like the same as in js.

Example:

let money;   // let money:any-->type
money = 20;
money = "Rohit";
If, I execute both then "no error" in terminal.
=> Hume iss case/sitauation se bachna h, otherwise it will be hetic for us.

<!-- unkown type -->
=> Similar to any type, as it also represent value of any type

Example:

let val2:unknon;

val2 = 20;
value2 = "Rohit"  //No error

# Major difference btw "any value" type and "unkownn" type

=> The unknown type is safer than any because you cannot perform operations on an unkown value without first narrowing its type through type checks.
=> Let understand above statement with example:

// any type
let money:any; // any type variable
money = 20;
console.log(money.toUpperCase()); // No error

/* Above in any type, if we are doing 
an operation of uppercase on number type value
, then it not giving any error, it's exceuting it smoothly
*/

// unkown type
let val2:unknown;
val2 = 102;
console.log(val2.toUpperCase()); // giving error

val2 = "Rohit";

if(val2 === 'string')
console.log(val2.toUpperCase()); // no error

=> /* So, this is the main difference btw the any type
    and unknown type.
*/  

=> Hence, we avoid to use any type, we can use unknown type when we don't know what value will be there in our variable.

<!-- A beginner problem-->
=> Generaly, If we decalre same variable name in different files in any js or any other langauage, 
then it's ok we can use it as both are in different files.
=> But, the problem arise in case of "TypeScript", here i have notices that we can't use same varaible name even in different files bcoz "TypeScript" by default treats all files as part of the same global scope (if they are not inside a module).
=> That's wy we are getting error => Cannot redeclare block-scoped variable 'Name'.

<!-- Solution -->
=> Use export / import (make them modules)

If you add an export {} at the top of each file, it makes the file a module, and then variables won’t clash globally.

<!-- Non-primitive type-->

# Array:
Syntax=> let varaible_name:data_type[] => [element1, element2, element3...];
=> []=> This indicates that it is an array

Examples:
let arr:number[] = [2,4,5,7];
let arr:string[] = ["rahul,"rohit"];
let arr:boolean[] = [true,false];

arr = ["Ajay", 4, "Sohan"] // error bcoz number aray only takes number types value

arr2 = ["Umar", 9, true] // error bcoz strung array only takes string type values

=> To give different types of values in an array: Syntax:-
=> let arr4:(number | string | boolean)[] = ["Rohan", "Sohan", true, 786, 990, false];

=> here, in above syntax, | this symbol is known us union which combines all different types in an array.

=> We can create array varaible without using type also as already discussed that ts compiler will assign any variable type automatically acc to there value.

# Tuples
=> Tuples are arrays with afixed number of elements of specific types.
=> We have to mention all datatypes present in tuples

Syntax=> let variable_name:[types] = [typle];

Example: 
let tuple:[string,number,boolean] = ["Rohit", 10, true];

<!--  Compile-time refers to the phase when the source code is translated(converted) into machine code or an intermediate format (e.g., bytecode). This is done by a compiler. -->


Errors detected at this phase are called compile-time errors.
Examples of compile-time errors include:
Syntax errors (e.g., missing semicolons).
Type mismatches (e.g., assigning a string to a variable declared as a number in TypeScript).
Variable declarations without initialization (if required by the language).


<!-- Runtime refers to the phase when the program is executed after it has been compiled (or interpreted). -->

<!-- Errors detected during this phase are called runtime errors.
Examples of runtime errors include:
Dividing by zero.
Accessing undefined variables or null references.
Running out of memory.
Examples of Runtime Activities:

Executing code instructions.
Handling user inputs.
Interacting with APIs or databases -->

=> C++ & JAVA are compile time languages, which have an intermediate which firstly converts the code into machine code or byte code and than that code is trasmitted to CPU which will execute the code.
=> The error come before executing the code at compile time is known as compile time error and the error come when code excute by CPU is known as runtime error.

=> In C++
            Compile Time           Run Time  
=> C++ CODE  ------->  Machine code ---->    CPU

=> In java
             Compile Time            Run Time 
=> Java CODE ------->     Byte Code  ----->  CPU

=> Java is slow than c++ bcoz of during compile time it's code converts into byte code, not machine code and for CPU machine code is much easier to understand than any other thing.

# In JavaScript:
=> JavaScript was interpreter language which means
   it's directly giving there code line by line to CPU for execution, there was no any intermediate btw CPU and JS Code.
=> Due to this reason js is slow than C++ as it giving code line by line to CPU but in c++ it converts whole code dirctly to achine code in one time which is easier to understand for CPU.

=> But when v8 engine intoduced in 2008 for js, then js become much faster than before.
=> At that time, JS converted into (JIT) Just in time language.
=> "Just in time (JIT)" is a combination of "Compile time" + "Interpreter time".

=> Doubt => Why not directly converted js into compile time language.
=> It have some reason, where one reason is that we are not deciding data type while decalaring variable in js and have more reasons also, let discuss those all reasons later.

<!-- JIT (Just in time) -->

=> V8 engine use JIT to exceute the js code, JIT means combination of Interpreter + Compiler.
=> Means, It uses same interpreter way but with compiler also. It do normal code exceution still in interpreter but when we use functions, loops then it uses compiler way also.
=> When a fn or loops call or runs again and again than v8 engines uses JIT to convert that code line by line using interpreter + also converting it in machine code or byte code also parallely, so due to this if a fn call again than no need to convert code again line by line, it directly use that converted machine code and sends to CPU to excute that code faster than first time.
=> So, this is the proceess of JIT (jUST In Time) which uses by v8 engine to exceute that code faster which runs again and again in code.
=> Hence, due this reason now js works faster than before when v8 engine not introduced in js.

<!-- Platform dependent and Platform independent -->

=> C++ is platform dependent and Java, Js are platform independent languages.
=> Platform dependent means, that machine code (binary) code of c++ which is converted through compiler are different in different devices like mac, windows, linus etc due to their different systems architecture, so only with machine code of c++ we can't run any program code in any devices.
=> That's why we have to give complete file to run any c++ code in an device, only machine code can't run that program in any device.
=> On, other hand Platform independent means no need to give file, we can give that byte code (In java) to any system, mac, window, linus or etc. we only need a JVM (Java virtual machine) to run that code in any system.
=> Same in js, it don't have any intermediate to run code. we only need a broweser to run any js file. So, js file can be run in any system.

<!-- Now main question is What type of "TypeScript" language ? -- >
<!-- Compiler or Interpreter or JIT (Just in time) -->

=> In TypeScript, it's compiler don't excute or run any code, it just converting ts code into js code
=> Same like in c++ it's compiler converting c++ code into machine code, similarly in java it's interpreter converting code into byte code.
=> So, we can say that ts is also a compiler langauage but actually it's only convertng ts code into js and than js will be run or exceuted that code.
=> Therfore, Ts is known as "Transpiler" language, just a fancy name bcoz it's jusy trasmiting code in js code, but we can say it as Compiler langauage also as working flow is same as in other lanaguage.

<!-- Compiler & Interpreter Basic Difference -->
=> Interpreter excute code line by line, means give line by line code direct to CPU, which will convert by CPU itself in it's binary code.
=> But, Compiler convert whole code into machine code and then it give it to CPU which can easily understand by CPU.

<!-- Objects -->


# Inline way
let obj1:{name:string,age:number,gender:string} = {
    name:"Rahul",
    age:27,
    gender:"male"
}

# Second way
let obj2:{name:string,age:number,gender:string};  // Only declared variable with type, like:- age:number; 
obj2 = {
    name:"Umar",
    age:23,
    gender:"male"
}

# Third way: Using Type Alises

type student = {
    name:string,
    roll_no:number
}

// s1 obj of student type
let s1:student = {
    name:"Umar",
    roll_no:786
}

# /* Fourth way: Using interface keyword 
(Recomended way bcoz it's more powerful, can write same name interface multiple time.
which will merge both interface values in a single one, if we want to give more variable
then it's easily possible here to add more varaible in a existing obj using interface).
So, avoid to use type way of obj, use this interface way
It is also more optimized the alias one, means compilation(translation) process takes less time, 
fast.
# */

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





