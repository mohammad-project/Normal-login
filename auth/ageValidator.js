function ageValidator(age){
    const errors = [];
    if(!age){
        errors.push("Age is required.")
    }
    else if(isNaN(age)){
        errors.push("Age must be a number.")
    }else{
        age = Number(age);
    if(age <18 || age>110){
        errors.push("Invalid age, must be between 18 and 110.");
    }
}
    return {isValid:errors.length ===0,
        errors
    }
}

module.exports = ageValidator;