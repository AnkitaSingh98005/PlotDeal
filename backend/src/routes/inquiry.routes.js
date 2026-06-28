const express = require('express');
const inquiryController = require('../controllers/inquiry.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

const router = express.Router();

router.post('/', authenticate, requireRole('buyer'), inquiryController.createInquiry);
router.get('/dealer/:dealerId', authenticate, requireRole('dealer', 'admin'), inquiryController.getDealerInquiries);
router.patch('/:id/respond', authenticate, requireRole('dealer'), inquiryController.respondToInquiry);

module.exports = router;
