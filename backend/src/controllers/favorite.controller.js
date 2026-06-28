const { v4: uuidv4 } = require('uuid');
const dataService = require('../services/data.service');
const plotService = require('../services/plot.service');
const { success, error } = require('../utils/response');

async function addFavorite(req, res, next) {
  try {
    const { plotId } = req.body;
    if (!plotId) return error(res, 'Plot ID is required', 400);

    const plot = await dataService.findById('plots', plotId);
    if (!plot) return error(res, 'Plot not found', 404);

    const existing = await dataService.findOne(
      'favorites',
      (f) => f.userId === req.user.id && f.plotId === plotId
    );
    if (existing) return error(res, 'Already in favorites', 409);

    const favorite = await dataService.create('favorites', {
      id: `fav-${uuidv4().slice(0, 8)}`,
      userId: req.user.id,
      plotId,
      createdAt: new Date().toISOString(),
    });

    return success(res, favorite, 'Added to favorites', 201);
  } catch (err) {
    next(err);
  }
}

async function getUserFavorites(req, res, next) {
  try {
    const userId = req.params.userId;
    if (req.user.id !== userId && req.user.role !== 'admin') {
      return error(res, 'Not authorized', 403);
    }

    const favorites = await dataService.findAll('favorites', (f) => f.userId === userId);
    const plots = await Promise.all(
      favorites.map(async (fav) => {
        const plot = await dataService.findById('plots', fav.plotId);
        return plot ? { ...fav, plot } : null;
      })
    );

    return success(res, plots.filter(Boolean), 'Favorites fetched');
  } catch (err) {
    next(err);
  }
}

async function removeFavorite(req, res, next) {
  try {
    const { plotId } = req.params;
    const favorite = await dataService.findOne(
      'favorites',
      (f) => f.userId === req.user.id && f.plotId === plotId
    );
    if (!favorite) return error(res, 'Favorite not found', 404);

    await dataService.delete('favorites', favorite.id);
    return success(res, null, 'Removed from favorites');
  } catch (err) {
    next(err);
  }
}

module.exports = {
  addFavorite,
  getUserFavorites,
  removeFavorite,
};
