const express = require('express');
const requirementController = require('../controllers/requirement.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

const router = express.Router();

router.post('/', authenticate, requireRole('buyer'), requirementController.createRequirement);
router.get('/', authenticate, requirementController.getRequirements);
router.patch('/:id/respond', authenticate, requireRole('dealer'), requirementController.respondToRequirement);

module.exports = router;
