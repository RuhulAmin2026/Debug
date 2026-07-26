// Broken conditional

function checkAdult(age){
    // if (age = 18) =error
    if((age >= 18)){
        return "Adult";
    }
    return "Minor";
}
// console.log(checkAdult(25));


function canApply(age, hasNID){
    // if(age == 18 || hasNID){
    if(age >= 18 && hasNID){
        return "Eligible";
    }
    return "Not Eligible";
}

// console.log(canApply(20, true));


function canAttendFinalExam(attendance, assignmentMark){
    // if(attendance > 90 && assignmentMark > 80){
    if(attendance >= 90 && assignmentMark >= 80){
        return "Eligible with scholarship";

    // } else if(attendance > 80 || assignmentMark > 50){
         } else if(attendance >= 80 && assignmentMark >= 50){
        return "Eligible For Final Exam";
    }
    else{
        return "Not Eligible";
    }
}

console.log(canAttendFinalExam(90, 79));
console.log(canAttendFinalExam(90, 45));
