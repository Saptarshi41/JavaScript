let a='deep'
let b=78
console.log(`hello my name is ${a} and my repocount is ${b}`)//string interpolation

const g=new String('deep-bose')
console.log(g)

console.log(g[0]);

console.log(g.__proto__);
console.log(g.length);
console.log(g.toUpperCase());
console.log(g.charAt(2));
console.log(g.indexOf('p'));
let f=g.substring(0,3)
console.log(f);//dont include the last number
let p=g.slice(-5,8)
console.log(p);

let c="    fdfd     "
console.log(c.trim());

console.log(c.trim().replace('fd','hu'));
console.log(g.split('-'));//almost everything like python






