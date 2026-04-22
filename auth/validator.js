const ageValidator = require('./ageValidator.js');

const validator = (req,res,next)=>{
    const {username,age,email,password} = req.body;
    const {isAgeValid,ageErr} = ageValidator(age);
    

}