

// //example of exports  -1

// const sum = (a,b) =>{
//     return a+b;
// }
// // console.log(sum(5,5));

// module.exports = sum;

// //example of exports  -2
// module.exports = (a,b) =>{
//     return a+b;
// }

const sum =(a,b)=>{
    return a+b;
}
const sub =(a,b)=>{
    return a-b;
}
module.exports = {
    sum,
    sub
};