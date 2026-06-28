const express = require('express');
const adminController = require('../controllers/admin.controller');
const { authenticate } = require('../middlewares/auth.middleware');
const { requireRole } = require('../middlewares/role.middleware');

const router = express.Router();

router.use(authenticate, requireRole('admin'));

router.get('/users', adminController.getAllUsers);
router.get('/plots/pending', adminController.getPendingPlots);
router.get('/dealers/unverified', adminController.getUnverifiedDealers);
router.patch('/dealers/:id/verify', adminController.verifyDealer);
router.patch('/plots/:id/approve', adminController.approvePlot);
router.patch('/plots/:id/reject', adminController.rejectPlot);
router.patch('/plots/:id/verify', adminController.verifyPlot);
router.delete('/plots/:id', adminController.deletePlot);

module.exports = router;
