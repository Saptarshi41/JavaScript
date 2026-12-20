const s=400
const b=new Number(100)
console.log(b);
console.log(s);
console.log(b.toString().length);
console.log(b.toFixed(4));//precision value
const a=new Number(123.8966)
console.log(a.toPrecision(3));

const h=10000000
console.log(h.toLocaleString('en-IN'))
console.log(Number.MIN_VALUE)

console.log(Math.random())// between 0 and 1
console.log((Math.random()*10) + 1);

const min=10
const max=20
console.log(Math.floor((Math.random() * (max-min+1))+min))