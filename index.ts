 interface person {
    name:string ;
    id : number;
    age : number;
 }

 let p : person = {
        name :"xoho",
        id : 90,
        age : 9  
}

//  types
type personType = {
    name:string ;
    id : number;
    age : number;
}
let p1 : personType = {
    name :"xoho",
    id : 90,
    age : 9  
}
//  difference between interface and type
//  interface can be extended
interface personType2 extends personType 
{
    address:string;
    phone:number;
}
// what is extends?
//  type cannot be extended
//  type can be intersected
//  type can be used to create union types

let p2 : personType2 = {
    name :"xoho",
    id : 90,
    age : 9,
    address: "123 Main St",
    phone: 1234567890  
}

// generics
function gen<T>(a: T, b: T): T[] {
    return [a,b];
}
