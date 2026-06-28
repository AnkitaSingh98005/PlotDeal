const express = require('express');
const plotController = require('../controllers/plot.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');
const { optionalAuth } = require('../middlewares/auth.middleware');

const router = express.Router();

router.get('/', optionalAuth, plotController.getPlots);
router.get('/:id', plotController.getPlotById);
router.post('/', authenticate, requireRole('dealer'), plotController.createPlot);
router.put('/:id', authenticate, requireRole('dealer', 'admin'), plotController.updatePlot);
router.delete('/:id', authenticate, requireRole('dealer', 'admin'), plotController.deletePlot);

module.exports = router;
