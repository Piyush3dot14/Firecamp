const express = require('express');
const router = express.Router();
const campgrounds = require('../controllers/campgrounds');

router.get('/', campgrounds.index);
router.get('/new', campgrounds.renderNewForm);
router.post('/', campgrounds.createCampground);
router.get('/:id', campgrounds.showCampground);

module.exports = router;
