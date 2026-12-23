//singleton
//made from constructors//Object.create
//object literals


const a=Symbol('key1')
const u={
    name: 'deep',
    age:19,
    location:'wb',
    logged:false,
    lastLogin:['monday','saturday'],
    'full name':'deep bose',
    [a]:'key1'//defined a as symbol not string
}

console.log(u.age);
console.log(u['age']);
console.log(u["full name"]);
console.log(u[a]);

console.log(u);

//Object.freeze(u)//freeze the object dont let chnages happen to it

u.age=20
console.log(u);

u.greeting=function()
{
    console.log('hello world');
    
}

u.greeting2=function()
{
    console.log(`hello world, ${this.name}`);
    
}
console.log(u.greeting());
console.log(u.greeting2());



