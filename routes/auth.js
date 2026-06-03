var express = require('express');
var router = express.Router();

const { register, login } = require('../controllers/auth');
const { validate } = require('express-validation');

const { registerSchema, loginSchema } = require('../validations/auth');

router.post('/register', register);
router.post('/login', login);
// router.post('/register', validate(registerSchema), register);
// router.post('/login', validate(loginSchema), login);

module.exports = router;
