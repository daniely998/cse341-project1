const express = require('express');
const router = express.Router();

const controllers = require('../controllers/contacts');

router.get('/', controllers.getAll);

router.get('/:id', controllers.getSingle);

router.post('/', controllers.createContact);

router.put('/:id', controllers.updateContact);

router.delete('/:id', controllers.deleteContact);

module.exports = router;