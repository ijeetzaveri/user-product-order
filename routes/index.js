var express = require('express');
var router = express.Router();
/* GET home page. */
router.get('/health', (req, res, next) => {
  return res.status(200).json({ status: 'ok', message: 'Server is running' });
});

router.use('/user', require('./users'));
router.use('/auth', require('./auth'));

module.exports = router;
