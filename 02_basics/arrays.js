let arr=[0,1,2,3,4,true,'deep']//JavaScript arrays are resizable and can contain a mix of different data types.
let arr1=[0,1,7,3,4]
let arr2=['deep','bose','messi']
let arr3=new Array(1,2,3,4)
console.log(arr1['2']);

//ARRAY METHODS
arr3.push(7)
console.log(arr3);

arr3.pop()
console.log(arr3)

arr3.unshift(9)
console.log(arr3);

arr3.shift()
console.log(arr3);

arr3.shift()
console.log(arr3);

console.log(arr3.includes(3));
console.log(arr3.indexOf(2));

let arr4=arr3.join()
arr3.shift()
console.log(arr4);
arr3.shift()
console.log(typeof arr4);

//slice,splice
let arr5=[4,3,2,5,6,7,8]
console.log('a ',arr5);
const b=arr5.slice(1,3)
console.log(b);
console.log('b ',arr5);

const c=arr5.splice(1,3)//it manipulates and deleet the original part of array and also include the last number of range
console.log(c);
console.log('c ',arr5);

