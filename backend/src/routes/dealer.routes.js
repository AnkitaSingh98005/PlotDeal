const express = require('express');
const dealerController = require('../controllers/dealer.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

const router = express.Router();

router.get('/me', authenticate, requireRole('dealer'), dealerController.getMyDealerProfile);
router.put('/me', authenticate, requireRole('dealer'), dealerController.updateDealerProfile);
router.get('/:id', dealerController.getDealerProfile);

module.exports = router;
