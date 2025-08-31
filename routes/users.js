var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('respond with a resource');
});

/* Display So cool at route /users/cool */
router.get('/cool', function(req, res, next) {
  res.send('Youre so cool brewster');
});

module.exports = router;
