const { Joi } = require('express-validation');

exports.registerSchema = Joi.object({
    body: Joi.object({ 
        name: Joi.string().required(),
        email: Joi.string().email().required(),
        password: Joi.string().required()
    })
});

exports.lgoinSchema = Joi.object({
    body: Joi.object({ 
        email: Joi.string().email().required(),
        password: Joi.string().required()
    })
});
