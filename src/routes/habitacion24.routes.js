const express = require('express');
const router = express.Router();
const habitacionController = require('../controllers/habitacion24.controller');
router.get('/', habitacionController.index);
router.get('/create', habitacionController.create);
router.post('/create', habitacionController.store);
router.get('/:id', habitacionController.show);

module.exports = router;
