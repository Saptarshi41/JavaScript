//const u=new Object()//singleton
const a={}//non singleton
console.log(a);//empty object
a.id='123ret'
a.name='deep'
a.logged='false'
console.log(a);

const f={
    age:19,
    fullname:{
        userfullname:{
            firstname:'deep',
            lastname:'bose'
        }
    }
}
console.log(f.fullname?.userfullname.firstname);

const obj1={
    1:'a',
    2:'b'
}
const obj2={
    3:'a',
    4:'b'
}

let obj3={obj1,obj2}
console.log(obj3);

const obj4=Object.assign({},obj1,obj2)//target-{},source-obj1,obj2,everything stored in {}
const obj5=Object.assign(obj1,obj2)//target-obj1,source-obj2,everything stored in obj1
const obj6={...obj1,...obj2}
console.log(obj6);


let users=[
    {
        id:1,
        name:'deep'
    },
     {
        id:1,
        name:'deep'
    },
     {
        id:1,
        name:'deep'
    }
]

users[1].name

console.log(a);
console.log(Object.keys(a));//array of keys
console.log(Object.entries(a));

console.log(a.hasOwnProperty('deep'));//to check if value exist or not

let course={
    name:'js',
    price:'999',
    instructor:'deep'
}

const{instructor:teacher}=course

console.log(teacher);

// {
//     'name':'deep',
//     'ag':19,
//     'price':'free'
// }//apis

[
    {},
    {},
    {}
]//another from of api