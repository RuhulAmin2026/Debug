


// function getLastTwo(arr)= {
//     return arr.slice(arr.length - 1, arr.length;
//     return XPathResult.toUppercase(); 
// }

// function getLastTwo(arr){
//     return arr.slice(arr.length - 2, arr.length); 
// }

// console.log(getLastTwo([10, 20, 30, 40]));



// function findIndexOfValue(arr, target){
//     for(let i = 0; i < arr.length; i++){

//         console.log('i =>', i, arr[i]);
//         if(arr[i].toString() === target.toString()){
//             return i;
//         }
//     }
//     return -1;
// }

// console.log(findIndexOfValue([10, 20, 30], 500));



function averageOfPositives(arr){
    let total = 0;
    let count = 0;

    for(let i = 0; i < arr.length; i++){
        if(arr[i] > 0){
       total =total + Number(arr[i].toFixed());
        }
       count++; 
    }
   return total / count; 
}

// console.log(averageOfPositives([-5, 10.22, 15.232, -2, 5])); 
console.log(averageOfPositives([2, 10, 20, 5])); 