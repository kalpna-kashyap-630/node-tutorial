const joi = require('joi');

const studentSchema = joi.object({
    name: joi.string().trim().min(3).required(),
    
    email: joi.string().trim().min(3).required(),
    address:joi.string().min(5).required(),
    phone_number:joi.string().pattern(/^[0-9]{10}$/)
    .required().messages({'string.pattern.base' : 'Phone number must be 10 digits'}),
    course: joi.string().required(),
    fees: joi.string().required()

});

// common validation apply in all api

const validateStudent = (req,res,next) => {
    const {error} = studentSchema.validate(req.body, {
        abortEarly:false 
    });

    if (error) {
        return res.status(400).json({
            errors: error.details.map(err => err.message)
        });
    }
    next();
};

module.exports = validateStudent;