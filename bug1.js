// broken loop

// condition
// return the sum of all numbers from 1 to n (inclusive)

// function sumRange(n){
//         let total = 0;
//     // for(let i = 1; i < n; i++){     note-   logical error
//         for(let i = 1; i <= n; i++){

//         console.log('i =>>', i);
//         // let total = 0;           note - block scope error 
//         total += i;
//         // return total;            note-  block scope error
//     }
//     return total;
// }

// // console.log(sumRange(5));



function sumArray(numbers){
    let total = 0;

    // for (let i = 0; i <= numbers.length; i++){   note- logical error
        for (let i = 0; i < numbers.length; i++){
        // console.log('i =>', i, numbers[i]);
        total += Number(numbers[i].toFixed(2)); 
    }
    return total;
}

console.log(sumArray([10, 20.2244, 30.524]));