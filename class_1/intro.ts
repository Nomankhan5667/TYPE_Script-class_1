let a: string = "10";

a = "test";
let chek:boolean=true;
// console.log(chek);

// Type inferences
let istrue = 123;
console.log(istrue);

// console.log(a);


let b: any = "343";
b = 123;
// console.log(b);

// let userName : (string | number | boolean)[] = [];

// userName.push("djjdij")
// userName.push(123);
// userName.push(true);

// console.log(userName);

let userDetails: {
    firstName:string;
    lastName:string;
    eligible:boolean;
    age:number;
    grade:string;
    country:string;
    
} = {
    
    firstName:"khss",
    lastName:"jxhjh",
    eligible:true,
    age:12,
    country:"PAKISTAN",
    grade:"A",
}

console.log(userDetails);


export{};

