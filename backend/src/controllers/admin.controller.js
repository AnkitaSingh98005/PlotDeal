const dataService = require('../services/data.service');
const authService = require('../services/auth.service');
const { success, error } = require('../utils/response');

async function getAllUsers(req, res, next) {
  try {
    const users = await dataService.findAll('users');
    const safe = users.map((u) => authService.sanitizeUser(u));
    return success(res, safe, 'Users fetched');
  } catch (err) {
    next(err);
  }
}

async function verifyDealer(req, res, next) {
  try {
    const dealer = await dataService.findById('dealers', req.params.id);
    if (!dealer) return error(res, 'Dealer not found', 404);

    const updatedDealer = await dataService.update('dealers', req.params.id, {
      isVerified: true,
    });

    await dataService.update('users', dealer.userId, { isVerified: true });

    return success(res, updatedDealer, 'Dealer verified');
  } catch (err) {
    next(err);
  }
}

async function approvePlot(req, res, next) {
  try {
    const plot = await dataService.findById('plots', req.params.id);
    if (!plot) return error(res, 'Plot not found', 404);

    const updated = await dataService.update('plots', req.params.id, {
      status: 'approved',
    });

    return success(res, updated, 'Plot approved');
  } catch (err) {
    next(err);
  }
}

async function rejectPlot(req, res, next) {
  try {
    const plot = await dataService.findById('plots', req.params.id);
    if (!plot) return error(res, 'Plot not found', 404);

    const updated = await dataService.update('plots', req.params.id, {
      status: 'rejected',
    });

    return success(res, updated, 'Plot rejected');
  } catch (err) {
    next(err);
  }
}

async function verifyPlot(req, res, next) {
  try {
    const plot = await dataService.findById('plots', req.params.id);
    if (!plot) return error(res, 'Plot not found', 404);

    const updated = await dataService.update('plots', req.params.id, {
      isVerified: true,
    });

    return success(res, updated, 'Plot marked as verified');
  } catch (err) {
    next(err);
  }
}

async function getPendingPlots(req, res, next) {
  try {
    const plots = await dataService.findAll('plots', (p) => p.status === 'pending');
    return success(res, plots, 'Pending plots fetched');
  } catch (err) {
    next(err);
  }
}

async function getUnverifiedDealers(req, res, next) {
  try {
    const dealers = await dataService.findAll('dealers', (d) => !d.isVerified);
    const enriched = await Promise.all(
      dealers.map(async (dealer) => {
        const user = await authService.getUserById(dealer.userId);
        return { ...dealer, user };
      })
    );
    return success(res, enriched, 'Unverified dealers fetched');
  } catch (err) {
    next(err);
  }
}

async function deletePlot(req, res, next) {
  try {
    const deleted = await dataService.delete('plots', req.params.id);
    if (!deleted) return error(res, 'Plot not found', 404);
    return success(res, null, 'Plot removed');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getAllUsers,
  verifyDealer,
  approvePlot,
  rejectPlot,
  verifyPlot,
  getPendingPlots,
  getUnverifiedDealers,
  deletePlot,
};
