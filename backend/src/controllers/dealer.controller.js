const dataService = require('../services/data.service');
const authService = require('../services/auth.service');
const { success, error } = require('../utils/response');

async function getDealerProfile(req, res, next) {
  try {
    const dealer = await dataService.findById('dealers', req.params.id);
    if (!dealer) return error(res, 'Dealer not found', 404);

    const user = await authService.getUserById(dealer.userId);
    return success(res, { ...dealer, user }, 'Dealer fetched');
  } catch (err) {
    next(err);
  }
}

async function getMyDealerProfile(req, res, next) {
  try {
    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    if (!dealer) return error(res, 'Dealer profile not found', 404);
    return success(res, dealer, 'Dealer profile fetched');
  } catch (err) {
    next(err);
  }
}

async function updateDealerProfile(req, res, next) {
  try {
    const dealer = await dataService.findOne('dealers', (d) => d.userId === req.user.id);
    if (!dealer) return error(res, 'Dealer profile not found', 404);

    const allowed = ['companyName', 'licenseNumber', 'address', 'city', 'experience'];
    const updates = {};
    allowed.forEach((key) => {
      if (req.body[key] !== undefined) updates[key] = req.body[key];
    });

    const updated = await dataService.update('dealers', dealer.id, updates);
    return success(res, updated, 'Dealer profile updated');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  getDealerProfile,
  getMyDealerProfile,
  updateDealerProfile,
};
