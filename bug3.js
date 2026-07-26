


// function getLastTwo(arr)= {
//     return arr.slice(arr.length - 1, arr.length;
//     return XPathResult.toUppercase(); 
// }

// function getLastTwo(arr){
//     return arr.slice(arr.length - 2, arr.length); 
// }

// console.log(getLastTwo([10, 20, 30, 40]));



function findIndexOfValue(arr, target){
    for(let i = 0; i < arr.length; i++){

        console.log('i =>', i, arr[i]);
        if(arr[i].toString() === target.toString()){
            return i;
        }
    }
    return -1;
}

console.log(findIndexOfValue([10, 20, 30], 500));