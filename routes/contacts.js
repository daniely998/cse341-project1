const express = require('express');
const router = express.Router();

const controllers = require('../controllers/contacts');

router.get('/', controllers.getAll);

router.get('/:id', controllers.getSingle);

module.exports = router;