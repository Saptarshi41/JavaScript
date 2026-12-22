let m=['modric','messi','kroos']
let n=['di maria','alvarez','de bruyne']

//m.push(n)
//console.log(m);//array inside array

c=m.concat(n)
console.log(c)

let d=[...m,...n]//spread , tretaing as single elements of array
console.log(d);

let e=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
let f=e.flat(Infinity)
console.log(f);

console.log(Array.isArray('deep'))
console.log(Array.from('deep'))
console.log(Array.from({name: 'deep'}))//empty array

let x=100
let y=200
let z=300
console.log(Array.of(x,y,z));
