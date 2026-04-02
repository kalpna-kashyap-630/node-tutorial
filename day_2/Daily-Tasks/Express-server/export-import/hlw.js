const calculate = require('./sum.js');
const {sum, sub} = calculate; //destructure
console.log("hello node js");
console.log(sum(3,7));
console.log(sub(5,5));