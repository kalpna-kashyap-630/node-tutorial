const joi = require('joi');

const employeSchema = joi.object({
    name: joi.string().trim().min(3).required(),
    
    profile: joi.string().trim().min(3).required(),

    salary: joi.string().required()

});

// common validation apply in all api

const validateEmploye = (req,res,next) => {
    const {error} = employeSchema.validate(req.body, {
        abortEarly:false 
    });

    if (error) {
        return res.status(400).json({
            errors: error.details.map(err => err.message)
        });
    }
    next();
};

module.exports = validateEmploye;