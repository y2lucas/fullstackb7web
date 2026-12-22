let DateFns = require('date-fns')


let dataOriginal = new Date(2014, 1, 11);
let data1 = DateFns.format(dataOriginal, "yyyy-MM-dd");
let data2 = DateFns.format(dataOriginal, 'dd/MM/yyyy');

console.log(data1);
console.log(data2);


