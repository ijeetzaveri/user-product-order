const { validate } = require('express-validation');

exports.validateSchema = async ({ body, query, params }) => {
    try {
        const validateBody = await validate(body);
        const validateQuery = await validate(query);
        const validateParams = await validate(params);
    } catch (error) {
        
    }
}