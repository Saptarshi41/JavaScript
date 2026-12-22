//dates
// let d=new Date()
// console.log(d.toString());
// console.log(d.toISOString());
// console.log(d.toLocaleString());
// console.log(typeof d);
// console.log(d.toLocaleDateString());

let e=new Date(2023,0,23)//months are starting from 0
console.log(e.toDateString());
let f=new Date(2023,1,21,4,5,34)
console.log(f.toLocaleString());

let g=new Date("01-23-2026")
console.log(g.toLocaleString());

let s=Date.now();

console.log(s);

console.log(g.getTime());
console.log(Math.floor(Date.now()/1000));//into seconds


let d=new Date()
console.log(d.getHours());//get

console.log(d.toLocaleString('default',{
    weekday: 'long',
    
}));

