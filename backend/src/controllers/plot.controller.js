const plotService = require('../services/plot.service');
const dataService = require('../services/data.service');
const { success, error } = require('../utils/response');
const { validatePlot } = require('../utils/validators');

async function getPlots(req, res, next) {
  try {
    const filters = { ...req.query };
    if (req.user?.role === 'admin' || req.user?.role === 'dealer') {
      if (req.query.includePending === 'true') {
        filters.includePending = 'true';
      }
    }
    const plots = await plotService.getPlots(filters);
    return success(res, plots, 'Plots fetched');
  } catch (err) {
    next(err);
  }
}

async function getPlotById(req, res, next) {
  try {
    const plot = await plotService.getPlotById(req.params.id);
    if (!plot) return error(res, 'Plot not found', 404);
    return success(res, plot, 'Plot fetched');
  } catch (err) {
    next(err);
  }
}

async function createPlot(req, res, next) {
  try {
    const validationErrors = validatePlot(req.body);
    if (validationErrors.length) {
      return error(res, 'Validation failed', 400, validationErrors);
    }

    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    if (!dealer) {
      return error(res, 'Dealer profile not found', 404);
    }

    const plot = await plotService.createPlot(dealer.id, req.body);
    return success(res, plot, 'Plot created', 201);
  } catch (err) {
    next(err);
  }
}

async function updatePlot(req, res, next) {
  try {
    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    const dealerId = dealer?.id;
    const isAdmin = req.user.role === 'admin';

    const plot = await plotService.updatePlot(req.params.id, dealerId, req.body, isAdmin);
    if (!plot) return error(res, 'Plot not found', 404);
    return success(res, plot, 'Plot updated');
  } catch (err) {
    next(err);
  }
}

async function deletePlot(req, res, next) {
  try {
    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    const dealerId = dealer?.id;
    const isAdmin = req.user.role === 'admin';

    const deleted = await plotService.deletePlot(req.params.id, dealerId, isAdmin);
    if (!deleted) return error(res, 'Plot not found', 404);
    return success(res, null, 'Plot deleted');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getPlots,
  getPlotById,
  createPlot,
  updatePlot,
  deletePlot,
};
