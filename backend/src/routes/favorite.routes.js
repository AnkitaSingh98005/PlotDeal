const express = require('express');
const favoriteController = require('../controllers/favorite.controller');
const { authenticate } = require('../middlewares/auth.middleware');

const router = express.Router();

router.post('/', authenticate, favoriteController.addFavorite);
router.get('/:userId', authenticate, favoriteController.getUserFavorites);
router.delete('/:plotId', authenticate, favoriteController.removeFavorite);

module.exports = router;
